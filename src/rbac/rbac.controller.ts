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
import { response, Response } from 'express';
import { UsersService } from 'src/users/users.service';

import { RolesService } from '../roles/roles.service';
import * as responses from '../utils/response.config';
import { AssignRoleDto } from './dto/assign-role.dto';

@Controller('rbac')
export class RbacController {
  constructor(
    private roleService: RolesService,
    private userService: UsersService,
  ) {}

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
}
