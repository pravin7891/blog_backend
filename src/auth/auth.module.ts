import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { LoginhistoryRepository } from './loginhistories.repository';
import { BasicAuthStrategy } from './basic.strategy';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { LoginhistoriesService } from './loginhistories.service';
import { JwtStrategy } from './jwt.strategy';
import { NotificationsModule } from 'src/notifications/notifications.module';
import { RolesModule } from 'src/roles/roles.module';
import { Loginhistory } from './entities/loginhistories.entity';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '3600s' },
    }),
    TypeOrmModule.forFeature([Loginhistory]),
    forwardRef(() => UsersModule),
    NotificationsModule,
    RolesModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    BasicAuthStrategy,
    JwtStrategy,
    LoginhistoriesService,
    LoginhistoryRepository,
  ],
  exports: [AuthService, LoginhistoryRepository],
})
export class AuthModule {}
