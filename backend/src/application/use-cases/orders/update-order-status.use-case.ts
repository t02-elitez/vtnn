import { Inject } from '@nestjs/common';
import { IOrderPort, ORDER_PORT } from '@domain/ports/order.port';
import { OrderStatus } from '@domain/entities/order.entity';

export class UpdateOrderStatusUseCase {
  constructor(
    @Inject(ORDER_PORT) private readonly orderPort: IOrderPort,
  ) {}

  async execute(id: string, status: OrderStatus) {
    return this.orderPort.updateStatus(id, status);
  }
}