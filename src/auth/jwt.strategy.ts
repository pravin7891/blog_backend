import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, HttpStatus, UnauthorizedException } from '@nestjs/common';
import { jwtConstants } from './constants';
import { AuthService } from './auth.service';
import * as responses from '../utils/response.config';
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtConstants.secret,
    });
  }

  async validate(payload: any) {
    console.log('validate jwt guard', payload.userid);
    const lh = await this.authService.find(payload['loginHistory']);
    if (lh.isActive !== true) {
      throw new UnauthorizedException();
    } else {
      return {
        userid: payload.userid,
        name: payload.name,
        email: payload.email,
        loginHistory: payload.loginHistory,
        roles: [...payload.roles],
      };
    }
  }
}
