import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DEFAULT_PAGE_SIZE, MAX_BLOG_IMAGES } from '../common/constants';
import { PrismaService } from '../prisma/prisma.service';
import { UploadsService } from '../uploads/uploads.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { BlogQueryDto } from './dto/blog-query.dto';

type BlogFiles = {
  coverImage?: Express.Multer.File[];
  galleryImages?: Express.Multer.File[];
};

@Injectable()
export class BlogsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploadsService: UploadsService,
  ) {}

  async getPublicBlogs(query: BlogQueryDto) {
    const page = query.page ?? 1;
    const limit = Math.min(query.limit ?? DEFAULT_PAGE_SIZE, DEFAULT_PAGE_SIZE);
    const where = {
      isPublished: true,
      ...(query.search
        ? {
            title: {
              contains: query.search,
              mode: 'insensitive' as const,
            },
          }
        : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.blog.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
        select: {
          id: true,
          title: true,
          slug: true,
          excerpt: true,
          coverImageUrl: true,
          publishedAt: true,
        },
      }),
      this.prisma.blog.count({ where }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  }

  async getPublicBlogBySlug(slug: string) {
    const blog = await this.prisma.blog.findFirst({
      where: {
        slug,
        isPublished: true,
      },
      select: {
        id: true,
      },
    });

    if (!blog) {
      throw new NotFoundException('Blog not found');
    }

    await this.prisma.blog.update({
      where: { id: blog.id },
      data: {
        viewCount: {
          increment: 1,
        },
      },
    });

    return this.prisma.blog.findUnique({
      where: {
        id: blog.id,
      },
      include: {
        images: {
          orderBy: {
            sortOrder: 'asc',
          },
        },
        comments: {
          where: {
            status: 'approved',
          },
          orderBy: {
            createdAt: 'desc',
          },
          select: {
            id: true,
            authorName: true,
            content: true,
            createdAt: true,
          },
        },
      },
    });
  }

  async getAdminBlogs() {
    return this.prisma.blog.findMany({
      include: {
        images: {
          orderBy: {
            sortOrder: 'asc',
          },
        },
        _count: {
          select: {
            comments: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
  }

  async getAdminBlogById(id: number) {
    const blog = await this.prisma.blog.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: {
            sortOrder: 'asc',
          },
        },
      },
    });

    if (!blog) {
      throw new NotFoundException('Blog not found');
    }

    return blog;
  }

  async createBlog(dto: CreateBlogDto, files: BlogFiles) {
    const coverImage = files.coverImage?.[0];
    const galleryImages = files.galleryImages ?? [];

    if (!coverImage) {
      throw new BadRequestException('Cover image is required');
    }

    if (galleryImages.length > MAX_BLOG_IMAGES) {
      throw new BadRequestException(`Additional images must not exceed ${MAX_BLOG_IMAGES}`);
    }

    await this.assertSlugAvailable(dto.slug);

    const coverImageUrl = await this.uploadsService.saveFile(coverImage);
    const galleryUrls = await Promise.all(galleryImages.map((file) => this.uploadsService.saveFile(file)));
    const publishNow = dto.isPublished ?? false;

    return this.prisma.blog.create({
      data: {
        title: dto.title,
        slug: dto.slug,
        excerpt: dto.excerpt,
        content: dto.content,
        coverImageUrl,
        isPublished: publishNow,
        publishedAt: publishNow ? new Date() : null,
        images: {
          create: galleryUrls.map((imageUrl, index) => ({
            imageUrl,
            sortOrder: index + 1,
          })),
        },
      },
      include: {
        images: true,
      },
    });
  }

  async updateBlog(id: number, dto: UpdateBlogDto, files: BlogFiles) {
    const blog = await this.getAdminBlogById(id);
    const preservedGalleryUrls = dto.existingGalleryImageUrls ?? blog.images.map((image) => image.imageUrl);
    const newGalleryFiles = files.galleryImages ?? [];

    if (preservedGalleryUrls.length + newGalleryFiles.length > MAX_BLOG_IMAGES) {
      throw new BadRequestException(`Additional images must not exceed ${MAX_BLOG_IMAGES}`);
    }

    if (dto.slug && dto.slug !== blog.slug) {
      await this.assertSlugAvailable(dto.slug);
    }

    let coverImageUrl = blog.coverImageUrl;

    if (files.coverImage?.[0]) {
      coverImageUrl = await this.uploadsService.saveFile(files.coverImage[0]);
      await this.uploadsService.removeFileByUrl(blog.coverImageUrl);
    }

    const removedImages = blog.images.filter((image) => !preservedGalleryUrls.includes(image.imageUrl));
    await Promise.all(removedImages.map((image) => this.uploadsService.removeFileByUrl(image.imageUrl)));

    const newGalleryUrls = await Promise.all(
      newGalleryFiles.map((file) => this.uploadsService.saveFile(file)),
    );

    return this.prisma.$transaction(async (tx) => {
      await tx.blogImage.deleteMany({
        where: {
          blogId: id,
          imageUrl: {
            notIn: preservedGalleryUrls,
          },
        },
      });

      await Promise.all(
        preservedGalleryUrls.map((imageUrl, index) =>
          tx.blogImage.updateMany({
            where: { blogId: id, imageUrl },
            data: {
              sortOrder: index + 1,
            },
          }),
        ),
      );

      if (newGalleryUrls.length > 0) {
        await tx.blogImage.createMany({
          data: newGalleryUrls.map((imageUrl, index) => ({
            blogId: id,
            imageUrl,
            sortOrder: preservedGalleryUrls.length + index + 1,
          })),
        });
      }

      return tx.blog.update({
        where: { id },
        data: {
          title: dto.title ?? blog.title,
          slug: dto.slug ?? blog.slug,
          excerpt: dto.excerpt ?? blog.excerpt,
          content: dto.content ?? blog.content,
          coverImageUrl,
          isPublished: dto.isPublished ?? blog.isPublished,
          publishedAt:
            !blog.publishedAt && (dto.isPublished ?? blog.isPublished) ? new Date() : blog.publishedAt,
        },
        include: {
          images: {
            orderBy: {
              sortOrder: 'asc',
            },
          },
        },
      });
    });
  }

  async publishBlog(id: number) {
    const blog = await this.getAdminBlogById(id);

    return this.prisma.blog.update({
      where: { id },
      data: {
        isPublished: true,
        publishedAt: blog.publishedAt ?? new Date(),
      },
    });
  }

  async unpublishBlog(id: number) {
    await this.getAdminBlogById(id);

    return this.prisma.blog.update({
      where: { id },
      data: {
        isPublished: false,
      },
    });
  }

  private async assertSlugAvailable(slug: string) {
    const existingBlog = await this.prisma.blog.findUnique({
      where: {
        slug,
      },
      select: {
        id: true,
      },
    });

    if (existingBlog) {
      throw new BadRequestException('Slug is already in use');
    }
  }
}
