import { IsArray, IsNotEmpty } from 'class-validator';

export class AssignPermissionDto {
  @IsNotEmpty()
  @IsArray()
  permissions: any;
}
