import { Inject } from '@nestjs/common';
import { IProductPort, PRODUCT_PORT } from '@domain/ports/product.port';

export class GetProductUseCase {
  constructor(
    @Inject(PRODUCT_PORT) private readonly productPort: IProductPort,
  ) {}

  async execute(slug: string) {
    return this.productPort.findBySlug(slug);
  }
}