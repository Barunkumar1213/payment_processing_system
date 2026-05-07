import { Queue } from 'bullmq';
import connection from '../config/redis';

export const paymentQueue = new Queue('payment-queue', {
  connection
});