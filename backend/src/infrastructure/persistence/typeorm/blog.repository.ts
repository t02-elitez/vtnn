import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BlogPostOrmEntity } from '@infrastructure/persistence/entities/blog-post.orm-entity';

@Injectable()
export class TypeOrmBlogRepository {
  constructor(
    @InjectRepository(BlogPostOrmEntity)
    private readonly repo: Repository<BlogPostOrmEntity>,
  ) {}

  findAll(options: { page: number; limit: number; isPublished?: boolean }) {
    const { page, limit, isPublished } = options;
    const skip = (page - 1) * limit;
    const where: any = {};
    if (isPublished !== undefined) where.isPublished = isPublished;

    return this.repo.findAndCount({
      where,
      relations: ['author'],
      skip,
      take: limit,
      order: { publishedAt: 'DESC' },
    });
  }

  findBySlug(slug: string) {
    return this.repo.findOne({ where: { slug }, relations: ['author'] });
  }

  create(data: Partial<BlogPostOrmEntity>) {
    const post = this.repo.create(data);
    return this.repo.save(post);
  }

  update(id: string, data: Partial<BlogPostOrmEntity>) {
    return this.repo.update(id, data);
  }

  delete(id: string) {
    return this.repo.delete(id);
  }
}