import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AdminSessionGuard } from './guards/admin-session.guard';

@Controller('admin/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Req() request: Request, @Body() dto: LoginDto) {
    return this.authService.login(request, dto);
  }

  @Post('register')
  register(@Req() request: Request, @Body() dto: RegisterDto) {
    return this.authService.register(request, dto);
  }

  @Post('logout')
  @UseGuards(AdminSessionGuard)
  logout(@Req() request: Request) {
    return this.authService.logout(request);
  }

  @Get('me')
  @UseGuards(AdminSessionGuard)
  me(@Req() request: Request) {
    return this.authService.getCurrentAdmin(request);
  }
}
