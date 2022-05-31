import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BlogsService } from './blogs.service';
import { BlogsController } from './blogs.controller';
import { BlogRepository } from './blogs.repository';

@Module({
  imports: [TypeOrmModule.forFeature([BlogRepository])],
  controllers: [BlogsController],
  providers: [BlogsService],
})
export class BlogsModule {}
