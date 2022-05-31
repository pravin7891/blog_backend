import { Module } from '@nestjs/common';
import { RolesModule } from 'src/roles/roles.module';
import { UsersModule } from 'src/users/users.module';
import { RbacController } from './rbac.controller';

@Module({
  imports: [RolesModule, UsersModule],
  controllers: [RbacController],
})
export class RbacModule {}
