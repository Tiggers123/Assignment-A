import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommentDto } from '../blogs/dto/create-comment.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CommentsService {
  constructor(private readonly prisma: PrismaService) {}

  async createComment(blogId: number, dto: CreateCommentDto) {
    const blog = await this.prisma.blog.findFirst({
      where: {
        id: blogId,
        isPublished: true,
      },
      select: {
        id: true,
      },
    });

    if (!blog) {
      throw new NotFoundException('Blog not found');
    }

    await this.prisma.comment.create({
      data: {
        blogId,
        authorName: dto.authorName,
        content: dto.content,
        status: 'pending',
      },
    });

    return {
      message: 'Comment submitted and is awaiting admin approval',
    };
  }

  async getAdminComments(status?: 'pending' | 'approved' | 'rejected') {
    return this.prisma.comment.findMany({
      where: status ? { status } : undefined,
      include: {
        blog: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
        reviewedByAdmin: {
          select: {
            id: true,
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async approveComment(id: number, adminId: number) {
    await this.ensureCommentExists(id);

    return this.prisma.comment.update({
      where: { id },
      data: {
        status: 'approved',
        reviewedAt: new Date(),
        reviewedByAdminId: adminId,
      },
    });
  }

  async rejectComment(id: number, adminId: number) {
    await this.ensureCommentExists(id);

    return this.prisma.comment.update({
      where: { id },
      data: {
        status: 'rejected',
        reviewedAt: new Date(),
        reviewedByAdminId: adminId,
      },
    });
  }

  private async ensureCommentExists(id: number) {
    const comment = await this.prisma.comment.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!comment) {
      throw new NotFoundException('Comment not found');
    }
  }
}
