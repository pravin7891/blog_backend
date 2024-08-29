import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
import { UserRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { generateRandom } from '../utils';
import * as dayjs from 'dayjs';
@Injectable()
export class UsersService {
  constructor(
    // @InjectRepository(UserRepository)
    private userRepository: UserRepository,
  ) {}

  async save(user: User) {
    return await this.userRepository.save(user);
  }

  async create(createUserDto: CreateUserDto) {
    return await this.userRepository.save(createUserDto);
  }

  async findAll() {
    return await this.userRepository.find();
  }
  async findUser(email) {
    return await this.userRepository.findUser(email);
  }
  async findOneByVerificationCode(code) {
    return await this.userRepository.findOneByVerificationCode(code);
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
    const offs = (filters.page - 1) * filters.perPage;
    filters.offset = offs < 0 ? 0 : offs;
    return await this.userRepository.getPaginationResults(filters);
  }

  async findOne(id: number) {
    return this.userRepository.findOne({
      where: { id: id },
      relations: ['roles'],
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);
    const updateObj = { ...user, ...updateUserDto};

    return await this.userRepository.save(updateObj);
  }

  async remove(id: number) {
    return this.userRepository.delete(id);
  }

  async createVerificationCode(id, length = 64): Promise<string> {
    const vcode = generateRandom(length);
    const dt = dayjs().add(24, 'h'); //add 24 hr of expiry time

    await this.userRepository.update(id, {
      verification_code: vcode,
      verification_code_expiry: dt.format(),
    });
    return vcode;
  }

  async verifyVerificationCode(token, update = false): Promise<any> {
    if (!token) return { isValid: false, user: null };
    const user = await this.userRepository.findOneByVerificationCode(token);
    if (!user) return { isValid: false, user: null };

    const expT = dayjs(user.verification_code_expiry).format();
    //console.log('Is Valid: ', expT, dayjs().format(), );
    const isValid = expT > dayjs().format();
    return { isValid, user };
  }
}
