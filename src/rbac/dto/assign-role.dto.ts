import { IsNotEmpty } from 'class-validator';

export class AssignRoleDto {
  @IsNotEmpty()
  userId: number;

  @IsNotEmpty()
  role: string;
}
