import { Injectable } from '@nestjs/common';
import { PermissionsService } from 'src/permissions/permissions.service';
import { RolesService } from 'src/roles/roles.service';
import { UsersService } from 'src/users/users.service';
import * as _ from 'lodash';

@Injectable()
export class RbacService {
  constructor(
    private roleService: RolesService,
    private userService: UsersService,
    private permissionService: PermissionsService,
  ) {}

  /**
   * check if user has specific permission to do a task.
   * @param permission
   * @param roles
   * @returns boolean
   */
  async checkAccess(permission = null, roles: any) {
    //Get all permission list by all roles of user
    const perms = await this.fetchUserPermissions(roles);

    //get only names from permissions
    const pnames = perms.map(({ name }) => name);
    console.log('checkAccess permissionList: ', pnames);
    return this.checkIfPermission(permission, pnames);
  }

  async checkIfPermission(per, availablePermsList = []) {
    return availablePermsList.includes(per);
  }

  /**
   * Fetch Permissions for all roles assigned to user
   * @param roles
   * @returns
   */
  async fetchUserPermissions(roles: number[]) {
    const rls = await this.roleService.getManyByNames(roles);
    const list = rls.map(({ permissions }) => permissions);
    const permissionList = _.flatten(list);
    if (permissionList) {
      return [...permissionList];
    } else {
      return [];
    }
  }
}
