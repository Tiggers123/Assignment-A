import { Transform } from 'class-transformer';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';
import { BLOG_SLUG_REGEX } from '../../common/constants';
import { ensureArray, normalizeSlugInput, parseBooleanInput } from '../../common/transformers';

export class CreateBlogDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => normalizeSlugInput(value))
  @Matches(BLOG_SLUG_REGEX, {
    message: 'Slug must use lowercase letters, numbers, and hyphens only',
  })
  slug: string;

  @IsString()
  @IsNotEmpty()
  excerpt: string;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsOptional()
  @Transform(({ value }) => parseBooleanInput(value))
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @Transform(({ value }) => ensureArray(value))
  existingGalleryImageUrls?: string[];
}
