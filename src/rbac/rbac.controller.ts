import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { PermissionsService } from 'src/permissions/permissions.service';
import { UsersService } from 'src/users/users.service';

import { RolesService } from '../roles/roles.service';
import * as responses from '../utils/response.config';
import { AssignRoleDto } from './dto/assign-role.dto';

@Controller('rbac')
export class RbacController {
  constructor(
    private roleService: RolesService,
    private userService: UsersService,
    private permissionService: PermissionsService,
  ) {}

  /**
   * Assign Roles to Users
   * @param assignRoleDto
   * @param res
   * @returns
   */
  @Post('assignroles')
  async assignRole(@Body() assignRoleDto: AssignRoleDto, @Res() res: Response) {
    try {
      //check user
      const user = await this.userService.findOne(assignRoleDto.userId);
      const role = await this.roleService.findRole(assignRoleDto.role);

      if (!user || !role) {
        return res
          .status(HttpStatus.UNPROCESSABLE_ENTITY)
          .json(
            responses.errorWithUnProcessable(
              'unable to process request for given data',
            ),
          );
      }
      user.roles = [role];
      await this.userService.save(user);
      return res.status(HttpStatus.OK).json(responses.successWithNoData());
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }

  /**
   * Assign Permissions
   * @param body
   * @param res
   * @returns
   */
  @Post('assignpermissions')
  async assignPermissionsToRoles(@Body() body, @Res() res: Response) {
    try {
      //console.log('body', body);
      if (!body.permissions) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json(
            responses.errorWithValidation(
              'Permissions are required and must be an array',
            ),
          );
      }
      for (const rbacObj of body.permissions) {
        const role = await this.roleService.findOne(rbacObj.role); //findRole by name
        if (!role) {
          continue;
        }
        role.permissions = [];
        for (const perm of rbacObj.permissions) {
          const permission = await this.permissionService.findOne(perm);
          if (!permission) {
            continue;
          }
          role.permissions.push(permission);
        }
        //console.log('role to save: ', role);
        await this.roleService.save(role);
      }
      return res.status(HttpStatus.OK).json(responses.successWithNoData());
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(responses.errorInternalServer());
    }
  }
}
