import {
  Connection,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
  UpdateEvent,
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

  async beforeUpdate(event: UpdateEvent<User>) {
    console.log('BeforeUpdate Hook called');
    if (event.entity.password) {
      console.log('Inside if');
      event.entity.password = await hashPassword(event.entity.password);
    }
  }
}
