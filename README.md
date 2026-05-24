# Allo Inventory Reservation System

## Overview

This project implements an inventory reservation system for multi-warehouse retail and D2C platforms.

The system prevents overselling during checkout by introducing temporary stock reservations.

Flow:

1. Customer reserves stock during checkout
2. Inventory is temporarily held
3. Payment success → reservation confirmed
4. Payment failure/cancel → reservation released
5. Expired reservations return inventory automatically

---

## Tech Stack

* Next.js (App Router)
* TypeScript
* Prisma
* Neon PostgreSQL
* Tailwind CSS
* Vercel

---

## Features

### Data Model

Entities:

* Product
* Warehouse
* Inventory
* Reservation

Reservation states:

* PENDING
* CONFIRMED
* RELEASED

Inventory tracks:

* totalStock
* reservedStock

---

## API Endpoints

### GET /api/products

Returns product inventory and available stock.

### GET /api/warehouses

Returns warehouses.

### POST /api/reservations

Creates inventory reservation.

Returns:

* 409 if inventory unavailable

### POST /api/reservations/:id/confirm

Confirms reservation.

Returns:

* 410 if reservation expired

### POST /api/reservations/:id/release

Releases reservation.

---

## Concurrency Handling

The reservation endpoint uses database transactions with row locking (`SELECT ... FOR UPDATE`).

This guarantees:

* Two simultaneous requests cannot reserve the same final unit.
* One request succeeds.
* Remaining requests receive 409 Conflict.

---

## Expiry Mechanism

Current implementation uses expiration timestamps (`expiresAt`) and validation during confirmation.

Production improvement:

* Vercel Cron Job or background worker to automatically release expired reservations.

---

## Local Setup

Clone repository:

git clone <repository-url>

Install dependencies:

npm install

Environment variables:

DATABASE_URL=<neon_database_url>

Generate Prisma client:

npx prisma generate

Run migrations:

npx prisma migrate dev

Seed database:

npx tsx prisma/seed.ts

Run application:

npm run dev

---

## Tradeoffs / Improvements

Future improvements:

* Redis distributed locking
* Idempotency support
* Background cleanup workers
* Better frontend error handling
* Reservation history dashboard
