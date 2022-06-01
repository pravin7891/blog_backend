import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { NotificationsService } from 'src/notifications/notifications.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserRepository)
    private userRepository: UserRepository,
  ) {}

  async save(user: User) {
    return await this.userRepository.save(user);
  }

  async create(createUserDto: CreateUserDto) {
    console.log('createUserDto', createUserDto);
    return await this.userRepository.save(createUserDto);
  }

  async findAll() {
    return await this.userRepository.find();
  }
  async findUser(email) {
    return await this.userRepository.findUser(email);
  }

  async getProfile(email: any) {
    return await this.userRepository.getProfile(email);
  }
  /**
   * get count for applied filters
   * @param filters
   * @returns
   */
  async getCount(filters) {
    return await this.userRepository.getPaginatedCount(filters);
  }
  /**
   * Get Paginated List of USers with privided filters
   * @param filters
   * @returns
   */
  async getPaginatedList(filters: any) {
    filters.offset = (filters.page - 1) * filters.perPage;
    return await this.userRepository.getPaginationResults(filters);
  }

  async findOne(id: number) {
    return this.userRepository.findOne({
      where: { id: id },
      relations: ['roles'],
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    return this.userRepository.update(id, updateUserDto);
  }

  async remove(id: number) {
    return this.userRepository.delete(id);
  }
}
