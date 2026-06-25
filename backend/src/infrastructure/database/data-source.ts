import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { ProductOrmEntity } from '@infrastructure/persistence/entities/product.orm-entity';
import { CategoryOrmEntity } from '@infrastructure/persistence/entities/category.orm-entity';
import { UserOrmEntity } from '@infrastructure/persistence/entities/user.orm-entity';
import { OrderOrmEntity } from '@infrastructure/persistence/entities/order.orm-entity';
import { OrderItemOrmEntity } from '@infrastructure/persistence/entities/order-item.orm-entity';
import { BlogPostOrmEntity } from '@infrastructure/persistence/entities/blog-post.orm-entity';
import { PaymentOrmEntity } from '@infrastructure/persistence/entities/payment.orm-entity';

config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'vat_tu_nong_nghiep',
  entities: [
    ProductOrmEntity,
    CategoryOrmEntity,
    UserOrmEntity,
    OrderOrmEntity,
    OrderItemOrmEntity,
    BlogPostOrmEntity,
    PaymentOrmEntity,
  ],
  migrations: ['dist/migrations/*.js'],
  synchronize: process.env.NODE_ENV === 'development',
  logging: process.env.NODE_ENV === 'development',
});