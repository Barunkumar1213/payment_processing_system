import { Request, Response } from 'express';
import prisma from '../config/db';

export const paymentWebhook = async (req: Request, res: Response) => {
  const { paymentId, status } = req.body;

  const payment = await prisma.payment.findUnique({
    where: { id: paymentId }
  });

  if (!payment) {
    return res.status(404).json({
      message: 'Payment not found'
    });
  }

  if (payment.status === 'SUCCESS') {
    return res.json({
      message: 'Already processed'
    });
  }

  await prisma.payment.update({
    where: { id: paymentId },
    data: { status }
  });

  res.json({
    message: 'Webhook processed'
  });
};