import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { THAI_NUMBER_SPACE_REGEX } from '../../common/constants';

export class CreateCommentDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  authorName: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @Matches(THAI_NUMBER_SPACE_REGEX, {
    message: 'Comment must contain Thai characters, numbers, and spaces only',
  })
  content: string;
}
