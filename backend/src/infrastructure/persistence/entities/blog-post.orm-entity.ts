import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { BlogPost } from '@domain/entities/blog-post.entity';
import { UserOrmEntity } from './user.orm-entity';

@Entity('blog_posts')
export class BlogPostOrmEntity implements BlogPost {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ unique: true })
  slug: string;

  @Column('text')
  content: string;

  @Column('text', { nullable: true })
  excerpt: string;

  @Column('text', { array: true, nullable: true })
  tags: string[];

  @Column('uuid')
  authorId: string;

  @ManyToOne(() => UserOrmEntity)
  @JoinColumn({ name: 'author_id' })
  author?: UserOrmEntity;

  @Column('uuid', { nullable: true })
  categoryId: string;

  @Column('boolean', { default: false })
  isPublished: boolean;

  @Column('timestamptz', { nullable: true })
  publishedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}