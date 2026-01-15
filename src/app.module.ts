import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';

import { AuthGuard } from './core/auth/auth.guard';
import { UserModule } from './modules/user/user.module';
import { PrismaService } from './core/prisma/prisma.service';
import { AuthMiddleware } from './core/auth/auth.middleware';

@Module({
  imports: [
    UserModule,
    ConfigModule.forRoot({ envFilePath: '.env' }),
    JwtModule.register({
      global: true,
      secret: process.env.AUTH_SECRET_KEY,
      signOptions: { expiresIn: '2h' },
    }),
  ],
  providers: [PrismaService, { provide: APP_GUARD, useClass: AuthGuard }],
  controllers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*');
  }
}
