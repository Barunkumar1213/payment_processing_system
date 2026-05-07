# Payment Processing System

## Run Project

### 1. Install dependencies

```bash
npm install
```

### 2. Copy env

```bash
cp .env.example .env
```

### 3. Start Docker

```bash
docker-compose up -d
```

### 4. Run Prisma Migration

```bash
npx prisma migrate dev --name init
```

### 5. Start Backend

```bash
npm run dev
```

Server runs at:

http://localhost:5000

## Test API

### Create Payment

POST /payments

Headers:

Idempotency-Key: abc123

Body:

```json
{
  "amount": 1000,
  "currency": "INR"
}
```