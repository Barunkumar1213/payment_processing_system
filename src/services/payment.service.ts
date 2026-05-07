import prisma from '../config/db';
import { paymentQueue } from '../queues/payment.queue';

export const createPayment = async (
  data: any,
  idempotencyKey: string
) => {
  const existing = await prisma.payment.findUnique({
    where: { idempotencyKey }
  });

  if (existing) {
    return existing;
  }

  const payment = await prisma.payment.create({
    data: {
      amount: data.amount,
      currency: data.currency,
      idempotencyKey
    }
  });

  await paymentQueue.add(
    'process-payment',
    { paymentId: payment.id },
    {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000
      }
    }
  );

  return payment;
};

export const getPayment = async (paymentId: string) => {
  return prisma.payment.findUnique({
    where: { id: paymentId }
  });
};