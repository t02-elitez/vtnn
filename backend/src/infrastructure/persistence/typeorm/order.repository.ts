import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { IOrderPort } from '@domain/ports/order.port';
import { Order, OrderStatus } from '@domain/entities/order.entity';
import { OrderOrmEntity } from '@infrastructure/persistence/entities/order.orm-entity';
import { OrderItemOrmEntity } from '@infrastructure/persistence/entities/order-item.orm-entity';

@Injectable()
export class TypeOrmOrderRepository implements IOrderPort {
  constructor(
    @InjectRepository(OrderOrmEntity)
    private readonly repo: Repository<OrderOrmEntity>,
    @InjectRepository(OrderItemOrmEntity)
    private readonly itemRepo: Repository<OrderItemOrmEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(options: { userId?: string; status?: OrderStatus; page: number; limit: number }) {
    const { userId, status, page, limit } = options;
    const skip = (page - 1) * limit;
    const where: any = {};
    if (userId) where.userId = userId;
    if (status) where.status = status;

    const [orders, total] = await this.repo.findAndCount({
      where,
      relations: ['items', 'user'],
      skip,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { orders, total };
  }

  async findById(id: string): Promise<Order | null> {
    return this.repo.findOne({ where: { id }, relations: ['items', 'user'] });
  }

  async create(data: Partial<Order>): Promise<Order> {
    return this.dataSource.transaction(async (manager) => {
      const orderRepo = manager.getRepository(OrderOrmEntity);
      const itemRepo = manager.getRepository(OrderItemOrmEntity);

      const { items, ...orderData } = data;
      const order = orderRepo.create(orderData);
      const savedOrder = await orderRepo.save(order);

      if (items && items.length > 0) {
        const orderItems = items.map((item) =>
          itemRepo.create({ ...item, orderId: savedOrder.id }),
        );
        await itemRepo.save(orderItems);
      }

      const result = await this.findById(savedOrder.id);
      return result!;
    });
  }

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    await this.repo.update(id, { status });
    const result = await this.findById(id);
    return result!;
  }

  async cancel(id: string): Promise<Order> {
    await this.repo.update(id, { status: OrderStatus.CANCELLED });
    const result = await this.findById(id);
    return result!;
  }

  async getStats(): Promise<{ totalOrders: number; totalRevenue: number; pendingOrders: number }> {
    const [totalOrders, pendingOrders, revenueResult] = await Promise.all([
      this.repo.count(),
      this.repo.count({ where: { status: OrderStatus.PENDING } }),
      this.repo
        .createQueryBuilder('order')
        .select('SUM(order.total)', 'total')
        .where('order.status IN (:...statuses)', {
          statuses: [OrderStatus.DELIVERED, OrderStatus.COMPLETED],
        })
        .getRawOne(),
    ]);

    return {
      totalOrders,
      totalRevenue: parseFloat(revenueResult?.total) || 0,
      pendingOrders,
    };
  }
}