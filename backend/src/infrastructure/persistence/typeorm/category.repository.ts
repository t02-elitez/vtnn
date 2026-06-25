import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryOrmEntity } from '@infrastructure/persistence/entities/category.orm-entity';

@Injectable()
export class TypeOrmCategoryRepository {
  constructor(
    @InjectRepository(CategoryOrmEntity)
    private readonly repo: Repository<CategoryOrmEntity>,
  ) {}

  findAll() {
    return this.repo.find({ relations: ['children'] });
  }

  findBySlug(slug: string) {
    return this.repo.findOne({ where: { slug } });
  }

  create(data: Partial<CategoryOrmEntity>) {
    const category = this.repo.create(data);
    return this.repo.save(category);
  }

  update(id: string, data: Partial<CategoryOrmEntity>) {
    return this.repo.update(id, data);
  }

  delete(id: string) {
    return this.repo.delete(id);
  }
}