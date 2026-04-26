import { Controller, Get, Param, ParseIntPipe, Patch, Query, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { AdminSessionGuard } from '../auth/guards/admin-session.guard';
import { AdminCommentQueryDto } from './dto/admin-comment-query.dto';
import { CommentsService } from './comments.service';

@Controller('admin/comments')
@UseGuards(AdminSessionGuard)
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get()
  getAdminComments(@Query() query: AdminCommentQueryDto) {
    return this.commentsService.getAdminComments(query.status);
  }

  @Patch(':id/approve')
  approveComment(@Param('id', ParseIntPipe) id: number, @Req() request: Request) {
    return this.commentsService.approveComment(id, request.session.adminUserId!);
  }

  @Patch(':id/reject')
  rejectComment(@Param('id', ParseIntPipe) id: number, @Req() request: Request) {
    return this.commentsService.rejectComment(id, request.session.adminUserId!);
  }
}
