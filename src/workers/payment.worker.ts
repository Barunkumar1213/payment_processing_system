import { Worker } from 'bullmq';
import connection from '../config/redis';
import prisma from '../config/db';
import { simulateGateway } from '../services/gatewaySimulator.service';

new Worker(
  'payment-queue',
  async (job) => {
    const { paymentId } = job.data;

    const payment = await prisma.payment.findUnique({
      where: { id: paymentId }
    });

    if (!payment || payment.status !== 'PENDING') {
      return;
    }

    await prisma.payment.update({
      where: { id: paymentId },
      data: { status: 'PROCESSING' }
    });

    try {
      const result = await simulateGateway();

      await prisma.payment.update({
        where: { id: paymentId },
        data: {
          status: 'SUCCESS',
          externalReference: result.reference
        }
      });

      console.log(`Payment success ${paymentId}`);
    } catch (error) {
      await prisma.payment.update({
        where: { id: paymentId },
        data: {
          status: 'FAILED',
          retryCount: {
            increment: 1
          }
        }
      });

      throw error;
    }
  },
  { connection }
);