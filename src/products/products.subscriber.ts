import {
  Connection,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
} from 'typeorm';
import { Product } from './entities/product.entity';
import { generateUuid } from '../utils/index';

@EventSubscriber()
export class ProductSubscriber implements EntitySubscriberInterface<Product> {
  constructor(connection: Connection) {
    connection.subscribers.push(this);
  }
  listenTo() {
    return Product;
  }
  async beforeInsert(event: InsertEvent<Product>) {
    //console.log('BeforeInsert Hook called');
    event.entity.uuid = generateUuid();
  }
}
