import { Inject } from '@nestjs/common';
import { IOrderPort, ORDER_PORT } from '@domain/ports/order.port';
import { IProductPort, PRODUCT_PORT } from '@domain/ports/product.port';
import { CreateOrderDto } from '@application/dto/orders/create-order.dto';
import { OrderStatus, PaymentMethod } from '@domain/entities/order.entity';

export class CreateOrderUseCase {
  constructor(
    @Inject(ORDER_PORT) private readonly orderPort: IOrderPort,
    @Inject(PRODUCT_PORT) private readonly productPort: IProductPort,
  ) {}

  async execute(userId: string, dto: CreateOrderDto) {
    // 1. Validate products exist and have enough stock
    const items = await Promise.all(
      dto.items.map(async (item) => {
        const product = await this.productPort.findById(item.productId);
        if (!product) {
          throw new Error(`Product not found: ${item.productId}`);
        }
        if (product.stock < item.quantity) {
          throw new Error(`Insufficient stock for product: ${product.name}`);
        }
        return {
          productId: product.id,
          quantity: item.quantity,
          price: product.price,
        };
      }),
    );

    // 2. Calculate total
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // 3. Create order
    const order = await this.orderPort.create({
      userId,
      total,
      shippingName: dto.shipping.name,
      shippingPhone: dto.shipping.phone,
      shippingAddress: `${dto.shipping.address}, ${dto.shipping.ward}, ${dto.shipping.district}, ${dto.shipping.province}`,
      paymentMethod: PaymentMethod[dto.paymentMethod.toUpperCase()] || PaymentMethod.COD,
      status: OrderStatus.PENDING,
      items: items.map(item => ({
        ...item,
        id: undefined!,
        orderId: undefined!,
      })),
      note: dto.note,
    });

    // 4. Deduct stock (in real app, use transaction)
    for (const item of items) {
      const product = await this.productPort.findById(item.productId);
      if (product) {
        await this.productPort.update(item.productId, {
          stock: product.stock - item.quantity,
        });
      }
    }

    return order;
  }
}