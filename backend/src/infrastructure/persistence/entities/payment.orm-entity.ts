import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Payment, PaymentStatus } from '@domain/entities/payment.entity';
import { OrderOrmEntity } from './order.orm-entity';

@Entity('payments')
export class PaymentOrmEntity implements Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  orderId: string;

  @ManyToOne(() => OrderOrmEntity)
  @JoinColumn({ name: 'order_id' })
  order?: OrderOrmEntity;

  @Column()
  method: string;

  @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.PENDING })
  status: PaymentStatus;

  @Column({ nullable: true })
  transactionId: string;

  @Column('text', { nullable: true })
  transferReceipt: string;

  @Column('timestamptz', { nullable: true })
  paidAt: Date;

  @Column('timestamptz')
  createdAt: Date;
}