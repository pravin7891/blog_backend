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
    console.log('checkAccess: ');
    const roles_temp = roles.map(function (item) {
      return item.toLowerCase();
    });
    if (roles_temp.includes('admin') || roles_temp.includes('root')) {
      return true;
    }
    const perms = await this.fetchUserPermissions(roles);

    //get only names from permissions
    const pnames = perms.map(({ name }) => name);
    console.log('checkAccess permissionList: ', pnames);
    return this.checkIfPermission(permission, pnames);
  }

  /**
   * check If Permission Granted
   * @param per
   * @param availablePermsList
   * @returns
   */
  async checkIfPermission(per, availablePermsList = []) {
    const permsList = availablePermsList.map((element) =>
      element.toLowerCase(),
    );
    //console.log('permsList:', permsList);
    const match = permsList.includes(per);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [action, entity] = per.split(':');
    //console.log('Permission Check: ', action, entity);
    if (match === true) return true;

    //Check if Manage Permission on entity
    const matchAll = permsList.includes(`manage:${entity}`);
    return matchAll; // return true if found, else return false
  }

  /**
   * Fetch Permissions for all roles assigned to user
   * @param roles
   * @returns
   */
  async fetchUserPermissions(roles: number[]) {
    if (roles.length == 0) return [];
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
