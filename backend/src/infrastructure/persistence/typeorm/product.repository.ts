import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { IProductPort } from '@domain/ports/product.port';
import { Product } from '@domain/entities/product.entity';
import { ProductOrmEntity } from '@infrastructure/persistence/entities/product.orm-entity';
import { CategoryOrmEntity } from '@infrastructure/persistence/entities/category.orm-entity';

@Injectable()
export class TypeOrmProductRepository implements IProductPort {
  constructor(
    @InjectRepository(ProductOrmEntity)
    private readonly repo: Repository<ProductOrmEntity>,
    @InjectRepository(CategoryOrmEntity)
    private readonly categoryRepo: Repository<CategoryOrmEntity>,
  ) {}

  async findAll(options: { page: number; limit: number; categorySlug?: string; search?: string }) {
    const { page, limit, categorySlug, search } = options;
    const skip = (page - 1) * limit;

    const query = this.repo.createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .skip(skip)
      .take(limit)
      .orderBy('product.createdAt', 'DESC');

    if (categorySlug) {
      query.andWhere('category.slug = :categorySlug', { categorySlug });
    }

    if (search) {
      query.andWhere('product.name ILIKE :search', { search: `%${search}%` });
    }

    const [products, total] = await query.getManyAndCount();
    return { products, total };
  }

  async findBySlug(slug: string): Promise<Product | null> {
    return this.repo.findOne({ where: { slug }, relations: ['category'] });
  }

  async findById(id: string): Promise<Product | null> {
    return this.repo.findOne({ where: { id }, relations: ['category'] });
  }

  async create(data: Partial<Product>): Promise<Product> {
    const product = this.repo.create(data);
    return this.repo.save(product);
  }

  async update(id: string, data: Partial<Product>): Promise<Product> {
    await this.repo.update(id, data);
    const result = await this.findById(id);
    return result!;
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}