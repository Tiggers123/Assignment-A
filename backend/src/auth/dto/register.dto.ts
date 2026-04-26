import { IsNotEmpty, IsString, Matches, MinLength } from 'class-validator';

const ADMIN_USERNAME_REGEX = /^[a-zA-Z0-9_-]+$/;

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @Matches(ADMIN_USERNAME_REGEX, {
    message: 'Username must contain only letters, numbers, underscores, or hyphens',
  })
  username: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6, {
    message: 'Password must be at least 6 characters long',
  })
  password: string;
}
