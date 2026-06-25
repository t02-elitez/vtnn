export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export class Payment {
  id: string;
  orderId: string;
  method: string;
  status: PaymentStatus;
  transactionId?: string;
  transferReceipt?: string;
  paidAt?: Date;
  createdAt: Date;
}