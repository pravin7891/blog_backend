import { EntityRepository, Repository } from 'typeorm';
import { InjectRepository  } from '@nestjs/typeorm';
import { Loginhistory } from './entities/loginhistories.entity';
// @EntityRepository(Loginhistory)
export class LoginhistoryRepository extends Repository<Loginhistory> {
  constructor(
    @InjectRepository(Loginhistory)
    private lhRepository: Repository<Loginhistory>
) {
    super(lhRepository.target, lhRepository.manager, lhRepository.queryRunner);
}
  async destroyCurrentLoginSessions(userid) {
    const qb = this.createQueryBuilder('loginhistory');
    return await qb
      .update(Loginhistory)
      .set({ isActive: false })
      .where('userid = :userid', { userid })
      .execute();
  }
}
