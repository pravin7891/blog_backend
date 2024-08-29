import { Body, Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
import { BlogRepository } from './blogs.repository';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Injectable()
export class BlogsService {
  constructor(
    // @InjectRepository(BlogRepository)
    private blogRepository: BlogRepository,
  ) {}

  async create(createBlogDto: CreateBlogDto) {
    return await this.blogRepository.save(createBlogDto);
  }

  async findAll() {
    return await this.blogRepository.find();
  }

  async findOne(id: number) {
    return this.blogRepository.findOne({ where: { id: id } });
  }
  async findOneBySlug(slug: string) {
    return await this.blogRepository.findOneBy({blog_slug: slug});
  }
  async update(id: number, updateBlogDto: UpdateBlogDto) {
    return this.blogRepository.update(id, updateBlogDto);
  }

  async remove(id: number) {
    return this.blogRepository.delete(id);
  }
}
