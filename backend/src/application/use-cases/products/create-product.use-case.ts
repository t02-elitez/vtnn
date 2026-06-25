import { Inject } from '@nestjs/common';
import { IProductPort, PRODUCT_PORT } from '@domain/ports/product.port';
import { CreateProductDto } from '@application/dto/products/create-product.dto';
import { generateSlug } from '@shared/utils/slug.util';

export class CreateProductUseCase {
  constructor(
    @Inject(PRODUCT_PORT) private readonly productPort: IProductPort,
  ) {}

  async execute(dto: CreateProductDto) {
    const slug = dto.slug || generateSlug(dto.name);
    return this.productPort.create({
      name: dto.name,
      slug,
      description: dto.description,
      price: dto.price,
      stock: dto.stock,
      images: dto.images || [],
      categoryId: dto.categoryId,
      isFeatured: dto.isFeatured || false,
    });
  }
}