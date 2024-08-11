import { IsEmail, IsNotEmpty } from 'class-validator';

export class RegisterUserDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;

  device_os?: string;

  device_type?: string;

  user_ip?: string;
  user_agent?: string;
}
