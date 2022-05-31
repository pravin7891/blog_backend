import { EntityRepository, Repository } from 'typeorm';
import { Permission } from '../permissions/entities/permission.entity';
@EntityRepository(Permission)
export class PermissionsRepository extends Repository<Permission> {
  async findOneByEmail(email: string) {
    return this.findOne({ where: { email } });
  }
}
