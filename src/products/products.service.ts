import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsRepository } from './products.repository';
import { getPath } from 'src/utils';
@Injectable()
export class ProductsService {
  constructor(
    // @InjectRepository(ProductsRepository)
    private productRepository: ProductsRepository,
  ) {}

  async create(createProductDto) {
    createProductDto.featured_image = getPath(createProductDto.featured_image);
    const { name, slug } = createProductDto;
    const product = await this.findOneBySlug(slug);
    if (product) {
      return false;
    }
    return await this.productRepository.save(createProductDto);
  }

  async findAll() {
    return `This action returns all products`;
  }

  async findOne(id: string) {
    return await this.productRepository.findOneBy({uuid: id});
  }

  async findOneByUUID(uuid: string) {
    return await this.productRepository.findOne({
      select: [
        'name',
        'uuid',
        'description',
        'available_stock',
        'price',
        'createdAt',
        'updatedAt',
      ],
      where: { uuid },
    });
  }

  async findOneBySlug(slug: string) {
    return await this.productRepository.findOne({ where: { slug } });
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    return await this.productRepository.update(id, updateProductDto);
  }

  async remove(id: number) {
    return await this.productRepository.delete(id);
  }

  async removeByUUID(uuid: string) {
    return await this.productRepository.deleteByUUID(uuid);
  }
  /**
   * get count for applied filters
   * @param filters
   * @returns
   */
  async getCount(filters: any) {
    return await this.productRepository.getPaginatedCount(filters);
  }

  /**
   * Get Paginated List of USers with privided filters
   * @param filters
   * @returns
   */
  async getPaginatedList(filters: any) {
    const offs = (filters.page - 1) * filters.perPage;
    filters.offset = offs < 0 ? 0 : offs;
    return await this.productRepository.getPaginationResults(filters);
  }
}
