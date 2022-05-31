import {
  Connection,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
} from 'typeorm';
import { User } from './entities/user.entity';
import { hashPassword } from '../utils/index';
@EventSubscriber()
export class UserSubscriber implements EntitySubscriberInterface<User> {
  constructor(connection: Connection) {
    connection.subscribers.push(this);
  }
  listenTo() {
    return User;
  }
  async beforeInsert(event: InsertEvent<User>) {
    console.log('BeforeInsert Hook called');
    event.entity.password = await hashPassword(event.entity.password);
  }
}
