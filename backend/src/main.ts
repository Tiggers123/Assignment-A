import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import connectPgSimple from 'connect-pg-simple';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import { Pool } from 'pg';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = Number(configService.get('PORT') ?? 3000);
  const frontendUrl = configService.get<string>('FRONTEND_URL') ?? 'http://localhost:3001';
  const allowedOrigins = [frontendUrl, 'http://localhost:3001', 'http://127.0.0.1:3001'];
  const databaseUrl = configService.get<string>('DATABASE_URL');
  const sessionSecret = configService.get<string>('SESSION_SECRET') ?? 'super-secret-session';

  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required');
  }

  const PgStore = connectPgSimple(session);
  const pool = new Pool({
    connectionString: databaseUrl,
  });

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });
  app.use(cookieParser());
  app.use(
    session({
      store: new PgStore({
        pool,
        tableName: 'admin_sessions',
        createTableIfMissing: true,
      }),
      secret: sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
        maxAge: 1000 * 60 * 60 * 8,
      },
    }),
  );
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(port);
}
bootstrap();
