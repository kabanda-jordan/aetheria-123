# PostgreSQL Database Setup Guide for Aetheria E-Commerce

## Step 1: Install PostgreSQL

### Windows
1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Run the installer (PostgreSQL 16.x recommended)
3. During installation:
   - Set password for postgres user (remember this!)
   - Default port: 5432
   - Install pgAdmin 4 (GUI tool)

### Verify Installation
```bash
psql --version
# Should show: psql (PostgreSQL) 16.x
```

---

## Step 2: Create Database

### Option A: Using pgAdmin 4 (GUI)
1. Open pgAdmin 4
2. Connect to local server (password you set during install)
3. Right-click "Databases" → Create → Database
4. Name: `aetheria_ecommerce`
5. Owner: `postgres`
6. Click "Save"

### Option B: Using Command Line
```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE aetheria_ecommerce;

# Verify
\l

# Exit
\q
```

---

## Step 3: Update .env File

Open `server/.env` and ensure you have:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/aetheria_ecommerce?schema=public"
```

**Replace `YOUR_PASSWORD` with your actual PostgreSQL password!**

---

## Step 4: Run Prisma Migrations

### A) Generate Prisma Client
```bash
cd server
npx prisma generate
```

### B) Push Schema to Database
```bash
npx prisma db push
```

This will:
- Create all tables (User, Role, Product, Inventory, ProductMetric, ActivityLog)
- Set up relationships
- Create indexes

### C) Verify in Prisma Studio (Optional)
```bash
npx prisma studio
```
Opens browser at http://localhost:5555 to view database

---

## Step 5: Seed Initial Data

Run the seeder to create roles and admin user:

```bash
node prisma/seed.js
```

This creates:
- Roles: admin, manager, viewer
- Admin user:
  - Email: admin@aetheria.com
  - Password: admin123

---

## Step 6: Verify Setup

### Check Tables Were Created
```bash
psql -U postgres -d aetheria_ecommerce

# List all tables
\dt

# You should see:
# - User
# - Role
# - Product
# - Inventory
# - ProductMetric
# - ActivityLog

# Exit
\q
```

### Test Admin Login
```bash
# Start backend server
npm run dev

# In another terminal, test login API
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@aetheria.com","password":"admin123"}'

# Should return JWT token
```

---

## Step 7: Common Issues & Fixes

### Issue: "Connection refused"
**Fix:** Ensure PostgreSQL service is running:
```bash
# Windows: Open Services (services.msc)
# Look for "postgresql-x64-16" and start it
```

### Issue: "Database does not exist"
**Fix:** Create the database first (Step 2)

### Issue: "Password authentication failed"
**Fix:** Check your DATABASE_URL password matches PostgreSQL password

### Issue: "Port 5432 already in use"
**Fix:** Another PostgreSQL instance is running. Stop it or use different port.

---

## Database Schema Overview

```
User
├─ id (uuid, PK)
├─ name
├─ email (unique)
├─ passwordHash
├─ roleId (FK → Role)
├─ emailVerified
├─ createdAt
└─ updatedAt

Role
├─ id (uuid, PK)
├─ name (admin/manager/viewer)
└─ users (relation)

Product
├─ id (uuid, PK)
├─ name
├─ sku (unique)
├─ category
├─ price
├─ status (Healthy/Warning/Critical)
├─ images (array)
├─ description
├─ brand
├─ isDeleted
├─ deletedAt
├─ userId (FK → User)
├─ createdAt
└─ updatedAt

Inventory
├─ id (uuid, PK)
├─ productId (FK → Product, unique)
├─ stockLevel
├─ lowStockThreshold
└─ updatedAt

ProductMetric
├─ id (uuid, PK)
├─ productId (FK → Product)
├─ metricType (impressions/revenue/etc)
├─ value
└─ timestamp

ActivityLog
├─ id (uuid, PK)
├─ userId (FK → User)
├─ action
├─ entityType
├─ entityId
└─ timestamp
```

---

## Next Steps

1. ✅ Database created and migrated
2. ✅ Admin user seeded
3. 📋 Start backend: `npm run dev`
4. 📋 Test login with admin credentials
5. 📋 Create your first product via API or Dashboard

---

## Backup & Restore (Optional)

### Create Backup
```bash
pg_dump -U postgres aetheria_ecommerce > backup.sql
```

### Restore Backup
```bash
psql -U postgres aetheria_ecommerce < backup.sql
```

---

## Production Considerations

For production (Render, Railway, Heroku):
1. Use their provided DATABASE_URL
2. Run migrations: `npx prisma migrate deploy`
3. Don't commit `.env` file
4. Use environment variables in hosting platform
