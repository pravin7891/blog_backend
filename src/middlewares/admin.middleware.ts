import { HttpStatus } from '@nestjs/common';
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';
import { jwtConstants } from 'src/auth/constants';
import * as responses from '../utils/response.config';
import { AuthService } from 'src/auth/auth.service';
import { ROLES } from '../enums/index';

@Injectable()
export class AdminMiddleware implements NestMiddleware {
  constructor(private authService: AuthService) {}
  async use(req: Request, res: Response, next: NextFunction) {
    const t = req.headers['authorization'];
    const token = t.replace('Bearer ', '');
    const decoded: any = jwt.verify(token, jwtConstants.secret);

    console.log('Admin Middleware User', decoded.roles);

    if (!decoded.roles.includes(ROLES.ADMIN)) {
      return res
        .status(HttpStatus.UNAUTHORIZED)
        .json(responses.errorUnAuthorized());
    }
    console.log('inside admin role check');
    next();
  }
}
