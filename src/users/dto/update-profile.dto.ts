import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty } from 'class-validator';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserProfileDto extends PartialType(CreateUserDto) {
  @IsNotEmpty()
  name?: string;

  @IsNotEmpty()
  email?: string;
}
