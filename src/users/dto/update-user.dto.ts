import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty } from 'class-validator';
import { Role } from 'src/roles/entities/role.entity';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsNotEmpty()
  name?: string;

  @IsNotEmpty()
  email?: string;
  lastLoggedAt?: Date;
  roles?: Array<Role>;
}
