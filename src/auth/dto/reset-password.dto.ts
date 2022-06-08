import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { IsEqualTo } from 'src/decorators/IsEqualTo';

export class ResetPasswordDto {
  @IsNotEmpty()
  token: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/)
  password: string;

  @IsNotEmpty()
  @IsEqualTo('password', {
    /* you can also use additional validation options, like "groups" in your custom validation decorators. "each" is not supported */
    message: 'password and confirmPassword fields should match',
  })
  confirmPassword: string;
}
