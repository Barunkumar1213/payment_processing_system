# Payment Processing System - Complete Project Documentation

This documentation explains the complete architecture, folder structure, packages, Redis + BullMQ flow, PostgreSQL usage, and every important file used in the payment processing backend system.

---

# Project Objective

The goal of this project is to simulate a real-world payment gateway backend system.

The system supports:

- Payment lifecycle management
- Asynchronous processing
- Retry handling
- Idempotency
- Webhook handling
- Distributed system concepts

---

# Technologies Used

| Technology | Purpose |
|---|---|
| NodeJS | Backend runtime |
| ExpressJS | REST API handling |
| PostgreSQL | Relational database |
| Prisma | ORM for database operations |
| Redis | Queue storage |
| BullMQ | Background job processing |
| TypeScript | Type safety and maintainability |

---

# Why PostgreSQL?

Payment systems require:

- Strong consistency
- Transactions
- Reliability
- Relational integrity

PostgreSQL provides:

- ACID transactions
- Reliable updates
- Strong consistency
- Better handling for financial systems

---

# Why Redis?

Redis is an in-memory datastore.

In this project Redis is used to:

- Store BullMQ jobs
- Handle retries
- Store delayed jobs
- Manage queue state

Redis is extremely fast and ideal for queue systems.

---

# Why BullMQ?

BullMQ is a queue management library for NodeJS.

BullMQ provides:

- Background workers
- Retry handling
- Delayed jobs
- Exponential backoff
- Queue processing
- Concurrency handling

BullMQ internally uses Redis.

---

# Important Packages

| Package | Purpose |
|---|---|
| express | Create REST APIs |
| typescript | Adds type safety |
| dotenv | Loads environment variables |
| prisma | ORM for PostgreSQL |
| @prisma/client | Prisma database client |
| bullmq | Queue management |
| ioredis | Redis connection |
| swagger-ui-express | Swagger UI |
| swagger-jsdoc | Swagger documentation |
| winston | Structured logging |
| zod | Request validation |
| jest | Testing framework |

---

# Folder Structure Explanation

| Folder | Purpose |
|---|---|
| src/controllers | Handles API requests and responses |
| src/routes | Defines API endpoints |
| src/services | Business logic |
| src/workers | Background worker processing |
| src/queues | BullMQ queue setup |
| src/config | Database and Redis configuration |
| src/middleware | Reusable middleware |
| src/utils | Helper functions |
| prisma | Database schema and migrations |

---

# Overall Architecture

```text
Client
   ↓
Express API
   ↓
PostgreSQL
   ↓
BullMQ Queue
   ↓
Redis
   ↓
Worker
   ↓
Gateway Simulator
```

---

# Payment Lifecycle

The payment lifecycle contains four states:

```text
PENDING
PROCESSING
SUCCESS
FAILED
```

Flow:

```text
PENDING
   ↓
PROCESSING
   ↓
SUCCESS or FAILED
```

---

# Redis + BullMQ Working Flow

## Step 1 — Client Sends Payment Request

```http
POST /payments
```

---

## Step 2 — API Stores Payment

Payment is stored in PostgreSQL with:

```text
status = PENDING
```

---

## Step 3 — BullMQ Adds Job

BullMQ pushes payment processing job into Redis.

Example:

```ts
await paymentQueue.add(
  'process-payment',
  {
    paymentId: payment.id
  }
);
```

---

## Step 4 — Worker Listens To Queue

Worker continuously listens for new jobs.

```ts
new Worker(...)
```

---

## Step 5 — Worker Processes Payment

Worker:

```text
PENDING
↓
PROCESSING
↓
Gateway Call
↓
SUCCESS or FAILED
```

---

## Step 6 — Retry Logic

If gateway fails:

BullMQ retries automatically.

Example:

```ts
attempts: 3,
backoff: {
  type: 'exponential',
  delay: 2000
}
```

---

# Idempotency

Idempotency prevents duplicate payments.

Client sends:

```http
Idempotency-Key: payment-001
```

If same key is sent again:

- Existing payment is returned
- No duplicate payment is created

---

# Webhook Handling

Webhook endpoint:

```http
POST /webhooks/payment
```

Purpose:

- Simulate external provider callback
- Update payment status asynchronously
- Handle duplicate callbacks safely

---

# Important APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /payments | Create payment |
| GET | /payments/:id | Fetch payment status |
| POST | /webhooks/payment | Webhook callback |

---

# Example API Request

## Create Payment

```http
POST /payments
```

Headers:

```http
Content-Type: application/json
Idempotency-Key: payment-001
```

Body:

```json
{
  "amount": 1000,
  "currency": "INR"
}
```

---

# Example Response

```json
{
  "id": "123",
  "amount": 1000,
  "currency": "INR",
  "status": "PENDING"
}
```

---

# How To Run Project

## 1. Start Docker Containers

```bash
docker-compose up -d
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Run Prisma Migration

```bash
npx prisma migrate dev
```

---

## 4. Start Backend

```bash
npm run dev
```

---

## 5. Open Swagger UI

```text
http://localhost:5000/api-docs
```

---

## 6. Test APIs Using Postman

Test:

- Create Payment
- Get Payment
- Webhook Callback

---

# How To View Database

## Prisma Studio

Run:

```bash
npx prisma studio
```

Open:

```text
http://localhost:5555
```

---

# Important Backend Concepts Demonstrated

This project demonstrates:

- Asynchronous processing
- Queue architecture
- Distributed systems concepts
- Retry handling
- Exponential backoff
- Idempotency
- Background workers
- Webhook handling
- PostgreSQL consistency
- API documentation

---

# Real-World Analogy

## API

Cashier takes order quickly.

## Redis Queue

Kitchen order board.

## Worker

Chef preparing food.

## Gateway

Cooking process.

Customer does not wait inside kitchen.

This is exactly how asynchronous systems work.

---

# Final Conclusion

This project is designed as a production-style payment processing backend.

It demonstrates:

- Scalable backend architecture
- Queue-based processing
- Reliable retry handling
- Payment lifecycle management
- Distributed systems thinking
- Clean backend structure

This architecture is commonly used in real-world systems like:

- Stripe
- Razorpay
- Uber
- Swiggy
- Amazon
