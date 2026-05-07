import { Router } from 'express';
import { createPayment, getPayment } from '../controllers/payment.controller';

const router = Router();
/**
 * @swagger
 * /payments:
 *   post:
 *     summary: Create a payment
 *     tags:
 *       - Payments
 *     parameters:
 *       - in: header
 *         name: Idempotency-Key
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: number
 *               currency:
 *                 type: string
 *     responses:
 *       201:
 *         description: Payment created
 */
router.post('/', createPayment);
/**
 * @swagger
 * /payments/{id}:
 *   get:
 *     summary: Get payment status
 *     tags:
 *       - Payments
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Payment ID
 *     responses:
 *       200:
 *         description: Payment fetched successfully
 *       404:
 *         description: Payment not found
 */
router.get('/:id', getPayment);

export default router;