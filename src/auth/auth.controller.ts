import {
  Body,
  Controller,
  Post,
  Res,
  HttpStatus,
  forwardRef,
  Inject,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import * as responses from '../utils/response.config';
import { BasicAuthGuard } from './basic-auth.guard';
import { SendResetPasswordLinkDto } from './dto/send-reset-password-link.dto';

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
}
