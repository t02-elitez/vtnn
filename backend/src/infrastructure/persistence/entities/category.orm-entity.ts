import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Category } from '@domain/entities/category.entity';

@Entity('categories')
export class CategoryOrmEntity implements Category {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column('uuid', { nullable: true })
  parentId: string;

  @ManyToOne(() => CategoryOrmEntity, (category) => category.children, { nullable: true })
  @JoinColumn({ name: 'parent_id' })
  parent?: CategoryOrmEntity;

  @OneToMany(() => CategoryOrmEntity, (category) => category.parent)
  children?: CategoryOrmEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}