import {
  Body,
  Controller,
  Post,
  Res,
  HttpStatus,
  forwardRef,
  Inject,
  UseGuards,
  Param,
} from '@nestjs/common';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterUserDto } from './dto/register.dto';
import * as responses from '../utils/response.config';
import { BasicAuthGuard } from './basic-auth.guard';
import { SendResetPasswordLinkDto } from './dto/send-reset-password-link.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,
  ) {}

  @UseGuards(BasicAuthGuard)
  @Post('login')
  async login(@Body() loginDto: LoginDto, @Res() res: Response) {
    try {
      const data: any = {};
      const user = await this.authService.findUser(loginDto.email);
      if (!user) {
        return res
          .status(HttpStatus.UNPROCESSABLE_ENTITY)
          .json(
            responses.errorWithUnProcessable('email or password is incorrect'),
          );
      }
      //
      const isPasswordOk = await this.authService.comparePassword(
        loginDto.password,
        user.password,
      );
      //console.log('user: ', loginDto.password, user, isPasswordOk);
      if (!isPasswordOk) {
        return res
          .status(HttpStatus.UNPROCESSABLE_ENTITY)
          .json(
            responses.errorWithUnProcessable('email or password is incorrect'),
          );
      }

      //continue if user/password comnination verified
      data.access_token = await this.authService.loginUser(loginDto, user);
      return res
        .status(HttpStatus.OK)
        .json(responses.successWithData(data, 'Login Successfull.'));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  @UseGuards(BasicAuthGuard)
  @Post('register')
  async register(@Body() loginDto: RegisterUserDto, @Res() res: Response) {
    try {
      const data: any = {};
      const user = await this.authService.registerUser(loginDto);
      await this.authService.sendVerificationCode(user);
      return res
        .status(HttpStatus.OK)
        .json(responses.successWithData(data, 'Registered Successfull.'));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }
  @Post('sendResetPasswordLink')
  async sendResetPasswordLink(
    @Body() sendResetPasswordLinkDto: SendResetPasswordLinkDto,
    @Res() res: Response,
  ) {
    try {
      const { email } = sendResetPasswordLinkDto;
      const user = await this.authService.findUser(email);
      if (!user) {
        return res
          .status(HttpStatus.UNPROCESSABLE_ENTITY)
          .json(
            responses.errorWithUnProcessable(
              'Unable to process with provided data',
            ),
          );
      }

      //get link
      await this.authService.sendVerificationCode(user);
      return res
        .status(HttpStatus.OK)
        .json(responses.successWithNoData('Link sent successfully.'));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  /**
   * Verify Reset password Link
   */
  @Post('verifyResetPasswordLink')
  async verifyResetPasswordLink(@Body() body, @Res() res: Response) {
    try {
      const { token } = body;
      if (!token) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json(
            responses.errorWithValidation(
              'Unable to process with provided data',
            ),
          );
      }
      const isValid = await this.authService.verifyVerificationCode(token);
      if (!isValid) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json(responses.errorWithValidation('unable to verify token'));
      }
      return res
        .status(HttpStatus.OK)
        .json(responses.successWithNoData('User verified successfully.'));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }
  /**
   * Verify Reset password Link
   */
  @Post('resetPassword')
  async resetPassword(
    @Body() resetPasswordDto: ResetPasswordDto,
    @Res() res: Response,
  ) {
    try {
      const isOk = await this.authService.resetPassword(resetPasswordDto);

      if (!isOk) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json(
            responses.errorWithValidation(
              'Unable to process reset password request',
            ),
          );
      }
      return res
        .status(HttpStatus.OK)
        .json(responses.successWithNoData('Password reset successful.'));
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }
}
