import { InjectRepository  } from '@nestjs/typeorm';
import { DataSource, EntityRepository, Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Injectable } from '@nestjs/common';
// @EntityRepository(User)

// const dataSource = new DataSource(User)
// export const UserRepository = DataSource 
export class UserRepository extends Repository<User> {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>
) {
    super(userRepository.target, userRepository.manager, userRepository.queryRunner);
}
  async findOneByEmail(email: string) {
    return this.findOne({ where: { email } });
  }
  async findOneByVerificationCode(code: string) {
    return this.findOne({ where: { verification_code: code } });
  }
  /**
   * get User by email with Hidden columsn also
   * @param email string
   * @param ts boolean
   * @returns
   */
  async findUser(email: string, ts = false) {
    const qb = this.createQueryBuilder('user')
      .select('user')
      .addSelect('user.password')
      .leftJoinAndSelect('user.roles', 'roles');
    qb.addSelect('user.createdAt');
    qb.addSelect('user.createdAt');
    qb.where('user.email = :email', { email }).orWhere('user.id = :email', {
      email,
    });
    return await qb.getOne();
  }
  /**
   * get User by email with Hidden columsn also
   * @param email string
   * @param ts boolean
   * @returns
   */
  async getProfile(email: any) {
    const qb = this.createQueryBuilder('user')
      .select('user')
      .leftJoinAndSelect('user.roles', 'roles');
    qb.addSelect('user.createdAt');
    qb.addSelect('user.updatedAt');
    if (typeof email == 'string') {
      qb.where('user.email = :email', { email });
    } else {
      qb.where('user.id = :email', { email });
    }
    return await qb.getOne();
  }
  /**
   * Get Count of USers with privided filters
   * @param filters
   * @returns
   */
  async getPaginatedCount(filters: any) {
    const qb = this.createQueryBuilder('user');
    if (filters.s) {
      qb.where('user.name LIKE :str', { str: `%${filters.s}%` }).orWhere(
        'user.email = :str',
        { str: `%${filters.s}%` },
      );
    }
    //console.log(qb.getSql());
    return await qb.getCount();
  }

  /**
   * Generate query for pagination with privided filters
   * @param filters
   */
  async getPaginationResults(filters, relations = ['roles']) {
    const qb = this.createQueryBuilder('user');
    qb.leftJoinAndSelect('user.roles', 'role');
    if (filters.s) {
      qb.where('user.name LIKE :str', { str: `%${filters.s}%` }).orWhere(
        'user.email = :str',
        { str: `%${filters.s}%` },
      );
    }
    qb.offset(filters.offset).limit(filters.perPage);
    //console.log(qb.getSql());
    return await qb.getMany();
  }
}
