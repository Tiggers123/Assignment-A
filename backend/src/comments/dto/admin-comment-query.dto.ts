import { IsIn, IsOptional } from 'class-validator';

export class AdminCommentQueryDto {
  @IsOptional()
  @IsIn(['pending', 'approved', 'rejected'])
  status?: 'pending' | 'approved' | 'rejected';
}
