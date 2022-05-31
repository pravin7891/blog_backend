import { IsNotEmpty } from 'class-validator';

export class LoginDto {
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  password: string;

  device_os?: string;

  device_type?: string;

  user_ip?: string;
  user_agent?: string;
}
