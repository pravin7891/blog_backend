import { IsEmail } from 'class-validator';

export class SendResetPasswordLinkDto {
  @IsEmail()
  email: string;
}
