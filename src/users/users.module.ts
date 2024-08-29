import {
  Module,
  NestModule,
  MiddlewareConsumer,
  forwardRef,
} from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UserRepository } from './users.repository';
import { UserSubscriber } from './users.subscriber';
import { LoggerMiddleware } from 'src/middlewares/logger.middleware';
import { AdminMiddleware } from 'src/middlewares/admin.middleware';
import { AuthModule } from 'src/auth/auth.module';
import { RbacModule } from 'src/rbac/rbac.module';
import { PermissionsGuard } from 'src/rbac/permissions.guard';
import { NotificationsModule } from 'src/notifications/notifications.module';
import { RolesModule } from 'src/roles/roles.module';
import { User } from './entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    forwardRef(() => AuthModule),
    forwardRef(() => RbacModule),
    NotificationsModule,
    RolesModule,
  ],
  controllers: [UsersController],
  providers: [UsersService, UserSubscriber, UserRepository],
  exports: [UsersService, UserRepository],
})
export class UsersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('users');
  }
}
