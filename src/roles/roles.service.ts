import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RolesRepository } from './roles.repository';

@Injectable()
export class RolesService {
  constructor(
    // @InjectRepository(RolesRepository)
    private roleRepository: RolesRepository,
  ) {}
  async create(createRoleDto: CreateRoleDto) {
    return await this.roleRepository.save(createRoleDto);
  }

  async findAll() {
    return await this.roleRepository.find({
      relations: ['permissions'],
    });
  }

  async findOne(id: number) {
    return await this.roleRepository.findOneBy({id});
  }

  async findRole(name: string, permissions = false) {
    return await this.roleRepository.findOneByName(name, permissions);
  }

  async update(id: number, updateRoleDto: UpdateRoleDto) {
    return await this.roleRepository.update(id, updateRoleDto);
  }

  async remove(id: number) {
    return await this.roleRepository.delete(id);
  }

  async save(role: any) {
    return await this.roleRepository.save(role);
  }

  async getMany(ids: number[]) {
    return await this.roleRepository.findByIds(ids);
  }

  async getManyByNames(names: number[]) {
    return await this.roleRepository.getManyByNames(names);
  }
}
