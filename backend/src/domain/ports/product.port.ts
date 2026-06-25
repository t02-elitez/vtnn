import { Product } from '../entities/product.entity';

export const PRODUCT_PORT = Symbol('ProductPort');

export interface IProductPort {
  findAll(options: { page: number; limit: number; categorySlug?: string; search?: string }): Promise<{ products: Product[]; total: number }>;
  findBySlug(slug: string): Promise<Product | null>;
  findById(id: string): Promise<Product | null>;
  create(data: Partial<Product>): Promise<Product>;
  update(id: string, data: Partial<Product>): Promise<Product>;
  delete(id: string): Promise<void>;
}