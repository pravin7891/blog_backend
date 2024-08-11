import { EntityRepository, Repository } from 'typeorm';
import { Role } from './entities/role.entity';
@EntityRepository(Role)
export class RolesRepository extends Repository<Role> {
  async findOneByName(name: string, permission: boolean) {
    const opt: any = { where: {}, relations: [] };
    if (name) {
      opt.where.name = name;
    }
    if (permission) {
      opt.relations = ['permissions'];
    }
    return this.findOne(opt);
  }

  async getManyByNames(names) {
    const qb = this.createQueryBuilder('role');
    qb.leftJoinAndSelect('role.permissions', 'permission');
    qb.where('role.name IN (:...names)', { names: names });
    return await qb.getMany();
  }
  async findByIds(ids) {
    const qb = this.createQueryBuilder('role');
    qb.leftJoinAndSelect('role.permissions', 'permission');
    qb.where('role.id IN (:...ids)', { ids: ids });
    return await qb.getMany();
  }
}
