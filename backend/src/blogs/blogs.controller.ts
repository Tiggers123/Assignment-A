import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { AdminSessionGuard } from '../auth/guards/admin-session.guard';
import { CommentsService } from '../comments/comments.service';
import { BlogQueryDto } from './dto/blog-query.dto';
import { CreateBlogDto } from './dto/create-blog.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { BlogsService } from './blogs.service';

@Controller()
export class BlogsController {
  constructor(
    private readonly blogsService: BlogsService,
    private readonly commentsService: CommentsService,
  ) {}

  @Get('blogs')
  getPublicBlogs(@Query() query: BlogQueryDto) {
    return this.blogsService.getPublicBlogs(query);
  }

  @Get('blogs/:slug')
  getPublicBlogBySlug(@Param('slug') slug: string) {
    return this.blogsService.getPublicBlogBySlug(slug);
  }

  @Post('blogs/:blogId/comments')
  createComment(@Param('blogId', ParseIntPipe) blogId: number, @Body() dto: CreateCommentDto) {
    return this.commentsService.createComment(blogId, dto);
  }

  @Get('admin/blogs')
  @UseGuards(AdminSessionGuard)
  getAdminBlogs() {
    return this.blogsService.getAdminBlogs();
  }

  @Get('admin/blogs/:id')
  @UseGuards(AdminSessionGuard)
  getAdminBlogById(@Param('id', ParseIntPipe) id: number) {
    return this.blogsService.getAdminBlogById(id);
  }

  @Post('admin/blogs')
  @UseGuards(AdminSessionGuard)
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'coverImage', maxCount: 1 },
        { name: 'galleryImages', maxCount: 6 },
      ],
      {
        storage: memoryStorage(),
      },
    ),
  )
  createBlog(
    @Body() dto: CreateBlogDto,
    @UploadedFiles()
    files: {
      coverImage?: Express.Multer.File[];
      galleryImages?: Express.Multer.File[];
    },
  ) {
    return this.blogsService.createBlog(dto, files ?? {});
  }

  @Patch('admin/blogs/:id')
  @UseGuards(AdminSessionGuard)
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'coverImage', maxCount: 1 },
        { name: 'galleryImages', maxCount: 6 },
      ],
      {
        storage: memoryStorage(),
      },
    ),
  )
  updateBlog(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBlogDto,
    @UploadedFiles()
    files: {
      coverImage?: Express.Multer.File[];
      galleryImages?: Express.Multer.File[];
    },
  ) {
    return this.blogsService.updateBlog(id, dto, files ?? {});
  }

  @Patch('admin/blogs/:id/publish')
  @UseGuards(AdminSessionGuard)
  publishBlog(@Param('id', ParseIntPipe) id: number) {
    return this.blogsService.publishBlog(id);
  }

  @Patch('admin/blogs/:id/unpublish')
  @UseGuards(AdminSessionGuard)
  unpublishBlog(@Param('id', ParseIntPipe) id: number) {
    return this.blogsService.unpublishBlog(id);
  }
}
