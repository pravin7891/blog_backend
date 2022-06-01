import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { IsEqualTo } from 'src/decorators/IsEqualTo';

export class UpdatePasswordDto {
  @IsNotEmpty()
  oldPassword: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/)
  newPassword: string;

  @IsNotEmpty()
  @IsEqualTo('newPassword', {
    /* you can also use additional validation options, like "groups" in your custom validation decorators. "each" is not supported */
    message: 'newPassword and confirmNewPassword fields should match',
  })
  confirmNewPassword: string;
}
