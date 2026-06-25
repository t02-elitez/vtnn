import { Inject } from '@nestjs/common';
import { IProductPort, PRODUCT_PORT } from '@domain/ports/product.port';

export class ListProductsUseCase {
  constructor(
    @Inject(PRODUCT_PORT) private readonly productPort: IProductPort,
  ) {}

  execute(options: { page: number; limit: number; categorySlug?: string; search?: string }) {
    return this.productPort.findAll(options);
  }
}