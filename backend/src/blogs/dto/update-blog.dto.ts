import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional, IsString, Matches } from 'class-validator';
import { BLOG_SLUG_REGEX } from '../../common/constants';
import { ensureArray, normalizeSlugInput, parseBooleanInput } from '../../common/transformers';

export class UpdateBlogDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  @Transform(({ value }) => normalizeSlugInput(value))
  @Matches(BLOG_SLUG_REGEX, {
    message: 'Slug must use lowercase letters, numbers, and hyphens only',
  })
  slug?: string;

  @IsOptional()
  @IsString()
  excerpt?: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @Transform(({ value }) => parseBooleanInput(value))
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @Transform(({ value }) => ensureArray(value))
  existingGalleryImageUrls?: string[];
}
