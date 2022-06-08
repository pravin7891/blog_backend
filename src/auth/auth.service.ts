import { Injectable } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { comparePassword, getJWTToken } from '../utils';
import { User } from 'src/users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { LoginhistoriesService } from './loginhistories.service';
import { NotificationsService } from 'src/notifications/notifications.service';
import config from '../config';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
    private loginhistoriesService: LoginhistoriesService,
    private notificationService: NotificationsService,
  ) {}

  async findUser(email: string) {
    return await this.userService.findUser(email);
  }

  validateUser(username: string, password: string): any {
    // const user = await this.userService.findUser(email);
    // const resp = await this.comparePassword(pass, user.password);
    const isValid = this.validateUsernamePassword(username, password);
    console.log('BASic auth isValid: ', isValid);
    if (isValid) {
      return true;
    }
    return false;
  }
  /**
   * Valiate usernmae and password for Basic authentication
   * @param username
   * @param password
   * @returns boolean
   */
  validateUsernamePassword(username, password) {
    return (
      username === process.env.BASIC_USERNAME &&
      password == process.env.BASIC_PASSWORD
    );
  }
  /**
   *
   * @param password
   * @param hashed
   * @returns boolean
   *
   */
  async comparePassword(password, hashed) {
    return await comparePassword(password, hashed);
  }
  async find(id: number) {
    return await this.loginhistoriesService.find(id);
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
  /**
   * login User with DTO
   */
  async loginUser(loginDto: LoginDto, user: User) {
    try {
      if (process.env.MULTILOGINS) {
        await this.loginhistoriesService.deleteCurrentLoginSessions(user.id);
      }
      const loginHistory = await this.loginhistoriesService.create({
        userid: user.id,
        device_type: 'Web',
        device_os: loginDto.device_os ?? 'Unknown',
        user_agent: loginDto.user_agent ?? 'Mozilla',
        user_ip: loginDto.user_ip ?? '',
        isActive: true,
      });
      const payload = {
        userid: user.id,
        name: user.name,
        email: user.email,
        loginHistory: loginHistory.id,
        roles: user.roles.map(({ name }) => name),
      };
      await this.userService.update(user.id, { lastLoggedAt: new Date() });
      return getJWTToken(payload);
    } finally {
    }
  }

  async sendVerificationCode(user, length = 64) {
    const vtokn = await this.userService.createVerificationCode(
      user.id,
      length,
    );
    //console.log('Config: ', config(), process.env.FE_URL);
    const link = `${config().FE_URL}/auth/u/verify/${vtokn}`;
    const templateData = { ...user, link: link };
    this.notificationService.sendMail(
      user.email,
      'Reset Password Link',
      'password-reset-link',
      templateData,
    );
    return;
  }

  async verifyVerificationCode(code, update = false) {
    return await this.userService.verifyVerificationCode(code, update);
  }

  /**
   * reset password
   */
  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const { isValid, user } = await this.verifyVerificationCode(
      resetPasswordDto.token,
    );
    if (!isValid) return false;

    await this.userService.update(user.id, {
      password: resetPasswordDto.password,
      verification_code: null,
      verification_code_expiry: null,
    });
    return true;
  }
}
