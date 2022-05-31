import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RbacService } from './rbac.service';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector, private rbacService: RbacService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const permissions = this.reflector.get<string[]>(
      'permissions',
      context.getHandler(),
    );
    console.log('permissions:', permissions);
    // if (!permissions) {
    //   return true;
    // }
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    // console.log('From Permission Guard: ', request.user); working
    return await this.rbacService.checkAccess(permissions, user.roles); // matchRoles(roles, user.roles);
  }
}
