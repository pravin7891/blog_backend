import { EntityRepository, Repository } from 'typeorm';
import { InjectRepository  } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
@EntityRepository(Product)
export class ProductsRepository extends Repository<Product> {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>
) {
    super(productRepository.target, productRepository.manager, productRepository.queryRunner);
}
  /**
   * get product by email with Hidden columsn also
   * @param email string
   * @param ts boolean
   * @returns
   */
  async findProduct(uuid: string, ts = false) {
    const qb = this.createQueryBuilder('product').select('product');
    if (ts) {
      qb.addSelect('product.createdAt');
      qb.addSelect('product.createdAt');
    }
    qb.where('product.uuid = :uuid', { uuid }).orWhere('product.uuid = :uuid', {
      uuid,
    });
    return await qb.getOne();
  }

  /**
   * Get Count of products with privided filters
   * @param filters
   * @returns
   */
  async getPaginatedCount(filters: any) {
    const qb = this.createQueryBuilder('product');
    if (filters.s) {
      qb.where('product.name LIKE :str', { str: `%${filters.s}%` }).orWhere(
        'product.description = :str',
        { str: `%${filters.s}%` },
      );
    }
    //console.log(qb.getSql());
    return await qb.getCount();
  }

  /**
   * Generate query for pagination with privided filters
   * @param filters
   */
  async getPaginationResults(filters, relations = ['roles']) {
    const qb = this.createQueryBuilder('product');
    // qb.leftJoinAndSelect('product.roles', 'role');
    if (filters.s) {
      qb.where('product.name LIKE :str', { str: `%${filters.s}%` }).orWhere(
        'product.description = :str',
        { str: `%${filters.s}%` },
      );
    }
    qb.offset(filters.offset).limit(filters.perPage);
    //console.log(qb.getSql());
    return await qb.getMany();
  }

  /**
   * Delete by UUID
   */
  async deleteByUUID(uuid : string){
    const qb = this.createQueryBuilder('product').delete();
      qb.where('uuid = :uuid', { uuid: uuid });
     qb.execute();
    //console.log(qb.getSql());
    return;
  }
}
