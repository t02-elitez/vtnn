import { Inject } from '@nestjs/common';
import { IOrderPort, ORDER_PORT } from '@domain/ports/order.port';

export class CancelOrderUseCase {
  constructor(
    @Inject(ORDER_PORT) private readonly orderPort: IOrderPort,
  ) {}

  async execute(id: string) {
    return this.orderPort.cancel(id);
  }
}