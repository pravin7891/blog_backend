import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { NotificationsModule } from 'src/notifications/notifications.module';
import { ProductsRepository } from './products.repository';
import { MulterModule } from '@nestjs/platform-express';
import { ProductSubscriber } from './products.subscriber';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProductsRepository]),
    NotificationsModule,
    MulterModule.register({
      dest: './upload',
    }),
  ],
  controllers: [ProductsController],
  providers: [ProductsService, ProductSubscriber],
})
export class ProductsModule {}
