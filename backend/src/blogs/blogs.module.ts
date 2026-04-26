import { Module } from '@nestjs/common';
import { CommentsModule } from '../comments/comments.module';
import { UploadsModule } from '../uploads/uploads.module';
import { BlogsController } from './blogs.controller';
import { BlogsService } from './blogs.service';

@Module({
  imports: [UploadsModule, CommentsModule],
  controllers: [BlogsController],
  providers: [BlogsService],
  exports: [BlogsService],
})
export class BlogsModule {}
