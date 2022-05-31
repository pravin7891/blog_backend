import { PartialType } from '@nestjs/mapped-types';
import { Role } from 'src/roles/entities/role.entity';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  lastLoggedAt?: Date;
  roles?: Array<Role>;
}
