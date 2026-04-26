import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async register(request: Request, dto: RegisterDto) {
    const username = dto.username.trim();
    const existingAdmin = await this.prisma.admin.findUnique({
      where: { username },
      select: { id: true },
    });

    if (existingAdmin) {
      throw new ConflictException('Username is already in use');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const admin = await this.prisma.admin.create({
      data: {
        username,
        passwordHash,
      },
    });

    request.session.adminUserId = admin.id;
    request.session.adminUsername = admin.username;

    return {
      message: 'Registration successful',
      admin: {
        id: admin.id,
        username: admin.username,
      },
    };
  }

  async login(request: Request, dto: LoginDto) {
    const admin = await this.prisma.admin.findUnique({
      where: { username: dto.username.trim() },
    });

    if (!admin) {
      throw new UnauthorizedException('Invalid username or password');
    }

    const passwordMatches = await bcrypt.compare(dto.password, admin.passwordHash);

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid username or password');
    }

    request.session.adminUserId = admin.id;
    request.session.adminUsername = admin.username;

    return {
      message: 'Login successful',
      admin: {
        id: admin.id,
        username: admin.username,
      },
    };
  }

  async logout(request: Request) {
    await new Promise<void>((resolve, reject) => {
      request.session.destroy((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });

    return { message: 'Logout successful' };
  }

  getCurrentAdmin(request: Request) {
    return {
      id: request.session.adminUserId,
      username: request.session.adminUsername,
    };
  }
}
