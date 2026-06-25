import { Order, OrderStatus } from '../entities/order.entity';

export const ORDER_PORT = Symbol('OrderPort');

export interface IOrderPort {
  findAll(options: { userId?: string; status?: OrderStatus; page: number; limit: number }): Promise<{ orders: Order[]; total: number }>;
  findById(id: string): Promise<Order | null>;
  create(data: Partial<Order>): Promise<Order>;
  updateStatus(id: string, status: OrderStatus): Promise<Order>;
  cancel(id: string): Promise<Order>;
  getStats(): Promise<{ totalOrders: number; totalRevenue: number; pendingOrders: number }>;
}