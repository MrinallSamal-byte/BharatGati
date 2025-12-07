# Neuro-Transit Setup Guide

## Prerequisites

- **Node.js**: v18+ (LTS recommended)
- **PostgreSQL**: v14+
- **MongoDB**: v6+
- **npm** or **yarn**
- **Git**

---

## 1. Clone Repository

```bash
git clone https://github.com/MrinallSamal-byte/BharatGati.git
cd BharatGati
```

---

## 2. Install Dependencies

### Root Level
```bash
npm install
```

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

---

## 3. Database Setup

### PostgreSQL

1. **Create Database:**
```bash
createdb neurotransit
```

2. **Configure Environment:**
Create `backend/.env`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/neurotransit?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV="development"
```

3. **Run Migrations:**
```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

4. **Seed Data (Optional):**
```bash
npx prisma db seed
```

### MongoDB

1. **Start MongoDB:**
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:6

# Or local installation
mongod --dbpath /path/to/data
```

2. **Add to .env:**
```env
MONGODB_URI="mongodb://localhost:27017/neurotransit"
```

---

## 4. Mapbox Configuration

1. **Get API Key:**
   - Sign up at [Mapbox](https://www.mapbox.com/)
   - Get your access token

2. **Add to .env:**
```env
# Backend
MAPBOX_ACCESS_TOKEN="your-mapbox-token"

# Frontend (create frontend/.env.local)
NEXT_PUBLIC_MAPBOX_TOKEN="your-mapbox-token"
```

---

## 5. Payment Gateway Setup (Optional)

### Stripe
```env
STRIPE_SECRET_KEY="sk_test_your_stripe_key"
```

### Razorpay
```env
RAZORPAY_KEY_ID="your_razorpay_key"
RAZORPAY_SECRET="your_razorpay_secret"
```

---

## 6. Run Application

### Development Mode

**Option 1: Run All Services Together**
```bash
# From root directory
npm run dev
```

**Option 2: Run Separately**

Terminal 1 - Backend:
```bash
cd backend
npm run start:dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

### Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api/v1
- **API Docs**: http://localhost:3001/api/docs
- **Prisma Studio**: `npx prisma studio` (from backend/)

---

## 7. Create Admin User

### Using Prisma Studio
1. Run `npx prisma studio` from backend/
2. Open Users table
3. Create user with `role: "ADMIN"`

### Using API
```bash
curl -X POST http://localhost:3001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@neurotransit.com",
    "password": "Admin123!",
    "firstName": "Admin",
    "lastName": "User",
    "role": "ADMIN"
  }'
```

---

## 8. Start Simulation (For Testing)

1. **Login as Admin**
2. **Call Simulation API:**
```bash
curl -X POST http://localhost:3001/api/v1/simulation/start \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"vehicleCount": 20}'
```

3. **Monitor:**
```bash
curl http://localhost:3001/api/v1/simulation/status \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 9. Production Build

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

---

## 10. Docker Deployment (Optional)

### Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: neurotransit
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  mongodb:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  backend:
    build: ./backend
    ports:
      - "3001:3001"
    environment:
      DATABASE_URL: "postgresql://postgres:password@postgres:5432/neurotransit"
      MONGODB_URI: "mongodb://mongodb:27017/neurotransit"
    depends_on:
      - postgres
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  postgres_data:
  mongo_data:
```

### Run:
```bash
docker-compose up -d
```

---

## 11. Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

---

## 12. Common Issues & Solutions

### Issue: Prisma Client Not Generated
**Solution:**
```bash
cd backend
npx prisma generate
```

### Issue: Port Already in Use
**Solution:**
```bash
# Find and kill process
lsof -ti:3001 | xargs kill
```

### Issue: MongoDB Connection Failed
**Solution:**
```bash
# Check if MongoDB is running
mongosh --eval "db.adminCommand('ping')"
```

### Issue: Database Migration Failed
**Solution:**
```bash
# Reset database (CAUTION: Deletes all data)
npx prisma migrate reset
```

---

## 13. Environment Variables Reference

### Backend (.env)
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/neurotransit"
MONGODB_URI="mongodb://localhost:27017/neurotransit"

# JWT
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"

# Server
PORT=3001
NODE_ENV="development"

# Mapbox
MAPBOX_ACCESS_TOKEN="your-token"

# Payment (Optional)
STRIPE_SECRET_KEY="sk_test_xxx"
RAZORPAY_KEY_ID="rzp_xxx"
RAZORPAY_SECRET="xxx"

# Socket.io
SOCKET_IO_PORT=3002

# Simulation
ENABLE_SIMULATION="true"
MOCK_VEHICLES_COUNT=20
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL="http://localhost:3001/api/v1"
NEXT_PUBLIC_MAPBOX_TOKEN="your-token"
NEXT_PUBLIC_SOCKET_URL="http://localhost:3002"
```

---

## 14. Useful Commands

```bash
# Backend
npm run start:dev          # Development server
npm run build             # Build for production
npm run start             # Start production server
npx prisma studio         # Open Prisma Studio
npx prisma migrate dev    # Run migrations
npx prisma generate       # Generate Prisma Client

# Frontend
npm run dev               # Development server
npm run build             # Build for production
npm run start             # Start production server
npm run lint              # Run ESLint

# Both
npm run install:all       # Install all dependencies
npm run dev               # Run both frontend & backend
```

---

## 15. Architecture Overview

```
┌─────────────────────────────────────────────────┐
│                   Frontend                      │
│  Next.js + React + Tailwind + Mapbox          │
│             (Port 3000)                         │
└─────────────────┬───────────────────────────────┘
                  │
                  │ REST API + WebSocket
                  │
┌─────────────────▼───────────────────────────────┐
│                  Backend                        │
│        NestJS + Socket.io                      │
│             (Port 3001/3002)                   │
└──────┬──────────────────────┬──────────────────┘
       │                      │
       │                      │
┌──────▼──────┐        ┌──────▼──────┐
│  PostgreSQL │        │   MongoDB   │
│  (Prisma)   │        │  (Mongoose) │
│             │        │             │
│ • Users     │        │ • Live GPS  │
│ • Trips     │        │ • Traffic   │
│ • Wallet    │        │ • Heatmaps  │
└─────────────┘        └─────────────┘
```

---

## 16. Next Steps

1. ✅ Setup complete
2. 📱 Test user registration/login
3. 🚗 Start a trip
4. 💰 Check wallet balance
5. 🎮 Start simulation
6. 📊 Explore admin dashboard
7. 🏆 Check leaderboard

---

## Support

For issues or questions:
- GitHub Issues: https://github.com/MrinallSamal-byte/BharatGati/issues
- Email: support@neurotransit.com
