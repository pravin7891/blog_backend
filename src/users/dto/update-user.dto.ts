import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty } from 'class-validator';
import { Role } from 'src/roles/entities/role.entity';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  // name?: string;
  // email?: string;
  // password?: string;
  verification_code?: string;
  verification_code_expiry?: Date;
  lastLoggedAt?: Date;
  // roles?: Array<Role>;
}
