import { IsNotEmpty } from 'class-validator';

export class LoginhistoryDto {
  @IsNotEmpty()
  userid: number;

  device_os?: string;

  device_type?: string;

  user_ip?: string;
  user_agent?: string;

  @IsNotEmpty()
  isActive: boolean;
}
