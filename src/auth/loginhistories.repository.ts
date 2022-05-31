import { EntityRepository, Repository } from 'typeorm';
import { Loginhistory } from './entities/loginhistories.entity';
@EntityRepository(Loginhistory)
export class LoginhistoryRepository extends Repository<Loginhistory> {
  async destroyCurrentLoginSessions(userid) {
    const qb = this.createQueryBuilder('loginhistory');
    return await qb
      .update(Loginhistory)
      .set({ isActive: false })
      .where('userid = :userid', { userid })
      .execute();
  }
}
