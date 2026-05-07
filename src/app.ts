import express from 'express';
import paymentRoutes from './routes/payment.routes';
import webhookRoutes from './routes/webhook.routes';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';

const app = express();

app.use(express.json());

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use('/payments', paymentRoutes);
app.use('/webhooks', webhookRoutes);

export default app;