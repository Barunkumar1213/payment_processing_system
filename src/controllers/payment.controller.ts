import { Request, Response } from 'express';
import * as paymentService from '../services/payment.service';

export const createPayment = async (req: Request, res: Response) => {
  const payment = await paymentService.createPayment(
    req.body,
    req.headers['idempotency-key'] as string
  );

  res.status(201).json(payment);
};

export const getPayment = async (req: Request, res: Response) => {
  const payment = await paymentService.getPayment(req.params.id as string);

  res.json(payment);
};