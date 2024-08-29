import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
import { LoginhistoryDto } from './dto/loginhistory.dto';
import { LoginhistoryRepository } from './loginhistories.repository';

@Injectable()
export class LoginhistoriesService {
  constructor(
    // @InjectRepository(LoginhistoryRepository)
    private loginhistoriesRepository: LoginhistoryRepository,
  ) {}

  async create(loginhistoryDto: LoginhistoryDto) {
    return await this.loginhistoriesRepository.save(loginhistoryDto);
  }

  async find(id: number) {
    return await this.loginhistoriesRepository.findOneBy({id});
  }

  /**
   * Delete existing login sessions, if multi login is disabled
   */
  async deleteCurrentLoginSessions(userid) {
    return await this.loginhistoriesRepository.destroyCurrentLoginSessions(
      userid,
    );
  }
}
