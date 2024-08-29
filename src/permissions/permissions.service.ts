import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { PermissionsRepository } from './permissions.repository';

@Injectable()
export class PermissionsService {
  constructor(
    // @InjectRepository(PermissionsRepository)
    private permissionRepository: PermissionsRepository,
  ) {}
  async create(createPermissionDto: CreatePermissionDto) {
    return await this.permissionRepository.save(createPermissionDto);
  }

  async findAll() {
    return await this.permissionRepository.find();
  }
  async findPermission(name) {
    return await this.permissionRepository.findPermission(name);
  }

  async findOne(id: number) {
    return await this.permissionRepository.findOneBy({id});
  }

  async update(id: number, updatePermissionDto: UpdatePermissionDto) {
    return await this.permissionRepository.update(id, updatePermissionDto);
  }

  async remove(id: number) {
    return await this.permissionRepository.delete(id);
  }

  async save(permission: any) {
    return await this.permissionRepository.save(permission);
  }
}
