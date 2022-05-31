import { EntityRepository, Repository } from 'typeorm';
import { Permission } from '../permissions/entities/permission.entity';
@EntityRepository(Permission)
export class PermissionsRepository extends Repository<Permission> {
  async findPermission(name: string) {
    return this.findOne({ where: { name } });
  }
}
