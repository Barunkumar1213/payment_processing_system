import { Router } from 'express';
import { paymentWebhook } from '../controllers/webhook.controller';

const router = Router();
/**
 * @swagger
 * /webhooks/payment:
 *   post:
 *     summary: Payment webhook callback
 *     tags:
 *       - Webhooks
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               paymentId:
 *                 type: string
 *               status:
 *                 type: string
 *                 example: SUCCESS
 *     responses:
 *       200:
 *         description: Webhook processed
 */
router.post('/payment', paymentWebhook);

export default router;