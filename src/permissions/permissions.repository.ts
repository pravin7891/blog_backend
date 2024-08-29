import { EntityRepository, Repository } from 'typeorm';
import { InjectRepository  } from '@nestjs/typeorm';
import { Permission } from '../permissions/entities/permission.entity';
@EntityRepository(Permission)
export class PermissionsRepository extends Repository<Permission> {
  constructor(
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>
) {
    super(permissionRepository.target, permissionRepository.manager, permissionRepository.queryRunner);
}
  async findPermission(name: string) {
    return this.findOne({ where: { name } });
  }
}
