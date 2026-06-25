import { Inject } from '@nestjs/common';
import { IProductPort, PRODUCT_PORT } from '@domain/ports/product.port';
import { UpdateProductDto } from '@application/dto/products/update-product.dto';

export class UpdateProductUseCase {
  constructor(
    @Inject(PRODUCT_PORT) private readonly productPort: IProductPort,
  ) {}

  async execute(id: string, dto: UpdateProductDto) {
    return this.productPort.update(id, dto);
  }
}