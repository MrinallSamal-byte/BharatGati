# 🚗 Neuro-Transit - AI-Powered Smart Transportation Ecosystem

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10-red)](https://nestjs.com/)

A production-grade intelligent transport platform that modernizes urban mobility by integrating **FinTech** (Pay-As-You-Drive), **AI** (Traffic Prediction), **IoT** (Vehicle Health), and **Gamification**.

---

## 🌟 Key Features

### 💰 Financial & Billing (FinTech)
- **Pay-As-You-Drive (PAYD)**: Real-time billing with transparent cost calculation
  - Algorithm: `Cost = (Base Rate × Distance) × Congestion Factor`
- **Auto-Recharge Wallet**: Threshold-based automatic top-up
- **Smart Route Estimator**: Pre-trip cost, time, and carbon footprint calculator

### 🚦 Driving & Safety (Telematics)
- **Live Driver Score**: Real-time 0-100 score based on driving behavior
- **Predictive Maintenance**: Engine vibration alerts from OBU data
- **SOS Panic Button**: One-tap emergency alert with live location sharing
- **Violation Detection**: Automated e-challan system with image evidence

### 🏆 Rewards & Gamification
- **Eco-Points System**: Earn points for eco-friendly driving
- **City-Wide Leaderboard**: Ranking of safest drivers
- **Community Reporting**: Report potholes and earn karma points
- **Reward Redemption**: Use points for toll discounts and parking coupons

### ⚡ EV Companion
- **Range Prediction**: Real-time battery estimate based on traffic
- **Smart Charging**: Find and reserve charging slots
- **Charging Station Map**: Live availability tracking

### 📊 Admin Dashboard (The "City Brain")
- **3D Digital Twin**: Live city visualization with moving vehicles
- **AI Traffic Prediction**: 60-minute congestion forecasts
- **Dynamic Pricing Engine**: Real-time pricing adjustments
- **Infrastructure Monitoring**: Asset uptime and health tracking
- **Fleet Management**: Enterprise dashboards for logistics companies

### 🎮 Development Simulation Engine
- **Ghost Vehicles**: 20+ simulated cars on the map
- **Scenario Injection**: Random events (accidents, congestion, violations)
- **Financial Simulation**: Automated wallet deductions
- **OBU Data Simulation**: Mock sensor data streams

---

## 🏗️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Styling**: Tailwind CSS with Glassmorphism UI
- **Maps**: Mapbox GL JS
- **State Management**: Zustand
- **API Client**: Axios with React Query
- **Real-time**: Socket.io Client

### Backend
- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **Authentication**: JWT with Role-Based Guards
- **API Documentation**: Swagger/OpenAPI
- **Real-time**: Socket.io

### Databases
- **PostgreSQL** (via Prisma): Relational data
  - Users, Wallets, Trips, Violations, Infrastructure
- **MongoDB** (via Mongoose): Geo-spatial and time-series data
  - Live locations, Traffic heatmaps, Event logs

### DevOps & Tools
- **Containerization**: Docker
- **Version Control**: Git
- **Package Manager**: npm

---

## 📁 Project Structure

```
BharatGati/
├── backend/                 # NestJS Backend
│   ├── prisma/             # Database schema
│   │   └── schema.prisma   # Comprehensive data model
│   ├── src/
│   │   ├── auth/           # Authentication & JWT
│   │   ├── users/          # User management
│   │   ├── wallet/         # Financial transactions
│   │   ├── trips/          # Trip tracking & PAYD
│   │   ├── violations/     # E-challan system
│   │   ├── infrastructure/ # Asset monitoring
│   │   ├── gamification/   # Eco-points & rewards
│   │   ├── fleet/          # Fleet management
│   │   ├── simulation/     # Development simulator
│   │   └── common/         # Shared utilities
│   └── package.json
│
├── frontend/                # Next.js Frontend
│   ├── src/
│   │   ├── app/            # App router pages
│   │   ├── components/     # Reusable components
│   │   ├── lib/            # API client
│   │   ├── store/          # State management
│   │   └── utils/          # Helper functions
│   └── package.json
│
├── docs/                    # Documentation
│   ├── DATABASE_SCHEMA.md  # ER diagrams & schema docs
│   ├── API_DOCUMENTATION.md # Complete API reference
│   └── SETUP_GUIDE.md      # Installation & deployment
│
└── README.md               # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- MongoDB 6+
- Mapbox API Token

### 1. Clone Repository
```bash
git clone https://github.com/MrinallSamal-byte/BharatGati.git
cd BharatGati
```

### 2. Install Dependencies
```bash
# Root
npm install

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 3. Configure Environment
```bash
# Backend (.env)
DATABASE_URL="postgresql://user:password@localhost:5432/neurotransit"
MONGODB_URI="mongodb://localhost:27017/neurotransit"
JWT_SECRET="your-secret-key"
MAPBOX_ACCESS_TOKEN="your-mapbox-token"

# Frontend (.env.local)
NEXT_PUBLIC_API_URL="http://localhost:3001/api/v1"
NEXT_PUBLIC_MAPBOX_TOKEN="your-mapbox-token"
```

### 4. Setup Database
```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Run Application
```bash
# Option 1: Run all services
npm run dev

# Option 2: Run separately
cd backend && npm run start:dev
cd frontend && npm run dev
```

### 6. Access Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api/v1
- **API Docs**: http://localhost:3001/api/docs

---

## 📚 Documentation

- **[Setup Guide](docs/SETUP_GUIDE.md)**: Detailed installation and configuration
- **[API Documentation](docs/API_DOCUMENTATION.md)**: Complete API reference with examples
- **[Database Schema](docs/DATABASE_SCHEMA.md)**: ER diagrams and data model documentation

---

## 🔑 Key Algorithms

### Pay-As-You-Drive Billing
```
Cost = (baseRate × distanceKm) × congestionFactor

where:
- baseRate = $0.50/km (configurable)
- congestionFactor = 1.0 (normal) to 1.5 (peak hours)
```

### Driver Score Calculation
```
overallScore = (speedingScore + brakingScore + laneDisciplineScore + accelerationScore) / 4

Penalties:
- Speed > 80 km/h: -2 points
- Speed > 70 km/h: -1 point
- Harsh acceleration (|a| > 3 m/s²): -1 point
```

### Eco-Points Award
```
points = (lowSpeedTrips × 1) + (lowRPMTrips × 2) + (carPoolTrips × 5)
```

---

## 🎯 Role-Based Access

| Role | Dashboard | Permissions |
|------|-----------|-------------|
| **USER** | User App | Trips, Wallet, Driver Score, Eco-Points |
| **ADMIN** | Command Center | All features, Pricing config, Violations management |
| **EMERGENCY_SERVICE** | Green Corridor | SOS alerts, Traffic control |
| **FLEET_MANAGER** | Fleet Dashboard | Fleet analytics, Driver monitoring |

---

## 🧪 Development Simulation

Start the simulation engine to test without physical vehicles:

```bash
# Login as Admin, then:
curl -X POST http://localhost:3001/api/v1/simulation/start \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"vehicleCount": 20}'
```

Features:
- 20+ ghost vehicles moving on map
- Random scenarios (accidents, congestion)
- Automated violation generation
- Wallet deduction simulation

---

## 🛡️ Security Features

- **JWT Authentication**: Secure token-based auth
- **Role-Based Guards**: Endpoint-level access control
- **Password Hashing**: Bcrypt with salt
- **Fraud Detection**: GPS spoofing alerts
- **Rate Limiting**: API throttling (100 req/min)

---

## 📈 Performance

- **Real-time Updates**: < 100ms latency via Socket.io
- **Location Tracking**: 1000 updates/minute capacity
- **Database Queries**: Optimized with indexes
- **Geospatial Search**: MongoDB 2dsphere indexes

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Authors

- **Mrinall Samal** - [@MrinallSamal-byte](https://github.com/MrinallSamal-byte)

---

## 🙏 Acknowledgments

- Mapbox for mapping services
- NestJS & Next.js communities
- Prisma for excellent ORM

---

## 📞 Support

For issues or questions:
- **GitHub Issues**: [Create an issue](https://github.com/MrinallSamal-byte/BharatGati/issues)
- **Email**: support@neurotransit.com

---

**Built with ❤️ for smarter, greener urban mobility**

## December 2026 documentation notes

One docs-only improvement per PR during December 2026:

- [Auth module — operations handbook](docs/dec-2026-notes/001-auth-module-operations-handbook.md) (2026-12-01)
- [JWT auth guard — operations handbook](docs/dec-2026-notes/002-jwt-auth-guard-operations-handbook.md) (2026-12-01)
- [Roles guard and decorators — operations handbook](docs/dec-2026-notes/003-roles-guard-and-decorators-operations-handbook.md) (2026-12-01)
- [Fleet module — operations handbook](docs/dec-2026-notes/004-fleet-module-operations-handbook.md) (2026-12-01)
- [Trips module — operations handbook](docs/dec-2026-notes/005-trips-module-operations-handbook.md) (2026-12-01)
- [Wallet module — operations handbook](docs/dec-2026-notes/006-wallet-module-operations-handbook.md) (2026-12-01)
- [Violations module — operations handbook](docs/dec-2026-notes/007-violations-module-operations-handbook.md) (2026-12-02)
- [Gamification module — operations handbook](docs/dec-2026-notes/008-gamification-module-operations-handbook.md) (2026-12-02)
- [Infrastructure module — operations handbook](docs/dec-2026-notes/009-infrastructure-module-operations-handbook.md) (2026-12-02)
- [Simulation module — operations handbook](docs/dec-2026-notes/010-simulation-module-operations-handbook.md) (2026-12-02)
- [Users module — operations handbook](docs/dec-2026-notes/011-users-module-operations-handbook.md) (2026-12-02)
- [Prisma database service — operations handbook](docs/dec-2026-notes/012-prisma-database-service-operations-handbook.md) (2026-12-02)
- [Admin dashboard page — operations handbook](docs/dec-2026-notes/013-admin-dashboard-page-operations-handbook.md) (2026-12-02)
- [Traffic heatmap page — operations handbook](docs/dec-2026-notes/014-traffic-heatmap-page-operations-handbook.md) (2026-12-02)
- [Signal optimization page — operations handbook](docs/dec-2026-notes/015-signal-optimization-page-operations-handbook.md) (2026-12-03)
- [EV forecasting page — operations handbook](docs/dec-2026-notes/016-ev-forecasting-page-operations-handbook.md) (2026-12-03)
- [User driving score page — operations handbook](docs/dec-2026-notes/017-user-driving-score-page-operations-handbook.md) (2026-12-03)
- [User trips page — operations handbook](docs/dec-2026-notes/018-user-trips-page-operations-handbook.md) (2026-12-03)
- [User wallet page — operations handbook](docs/dec-2026-notes/019-user-wallet-page-operations-handbook.md) (2026-12-03)
- [Frontend API client — operations handbook](docs/dec-2026-notes/020-frontend-api-client-operations-handbook.md) (2026-12-03)
- [Auth module — troubleshooting guide](docs/dec-2026-notes/021-auth-module-troubleshooting-guide.md) (2026-12-03)
- [JWT auth guard — troubleshooting guide](docs/dec-2026-notes/022-jwt-auth-guard-troubleshooting-guide.md) (2026-12-03)
- [Roles guard and decorators — troubleshooting guide](docs/dec-2026-notes/023-roles-guard-and-decorators-troubleshooting-guide.md) (2026-12-04)
- [Fleet module — troubleshooting guide](docs/dec-2026-notes/024-fleet-module-troubleshooting-guide.md) (2026-12-04)
- [Trips module — troubleshooting guide](docs/dec-2026-notes/025-trips-module-troubleshooting-guide.md) (2026-12-04)
- [Wallet module — troubleshooting guide](docs/dec-2026-notes/026-wallet-module-troubleshooting-guide.md) (2026-12-04)
- [Violations module — troubleshooting guide](docs/dec-2026-notes/027-violations-module-troubleshooting-guide.md) (2026-12-04)
- [Gamification module — troubleshooting guide](docs/dec-2026-notes/028-gamification-module-troubleshooting-guide.md) (2026-12-04)
- [Infrastructure module — troubleshooting guide](docs/dec-2026-notes/029-infrastructure-module-troubleshooting-guide.md) (2026-12-04)
- [Simulation module — troubleshooting guide](docs/dec-2026-notes/030-simulation-module-troubleshooting-guide.md) (2026-12-04)
- [Users module — troubleshooting guide](docs/dec-2026-notes/031-users-module-troubleshooting-guide.md) (2026-12-05)
- [Prisma database service — troubleshooting guide](docs/dec-2026-notes/032-prisma-database-service-troubleshooting-guide.md) (2026-12-05)
- [Admin dashboard page — troubleshooting guide](docs/dec-2026-notes/033-admin-dashboard-page-troubleshooting-guide.md) (2026-12-05)
- [Traffic heatmap page — troubleshooting guide](docs/dec-2026-notes/034-traffic-heatmap-page-troubleshooting-guide.md) (2026-12-05)
- [Signal optimization page — troubleshooting guide](docs/dec-2026-notes/035-signal-optimization-page-troubleshooting-guide.md) (2026-12-05)
- [EV forecasting page — troubleshooting guide](docs/dec-2026-notes/036-ev-forecasting-page-troubleshooting-guide.md) (2026-12-05)
- [User driving score page — troubleshooting guide](docs/dec-2026-notes/037-user-driving-score-page-troubleshooting-guide.md) (2026-12-05)
- [User trips page — troubleshooting guide](docs/dec-2026-notes/038-user-trips-page-troubleshooting-guide.md) (2026-12-05)
- [User wallet page — troubleshooting guide](docs/dec-2026-notes/039-user-wallet-page-troubleshooting-guide.md) (2026-12-05)
- [Frontend API client — troubleshooting guide](docs/dec-2026-notes/040-frontend-api-client-troubleshooting-guide.md) (2026-12-06)
- [Auth module — accessibility checklist](docs/dec-2026-notes/041-auth-module-accessibility-checklist.md) (2026-12-06)
- [JWT auth guard — accessibility checklist](docs/dec-2026-notes/042-jwt-auth-guard-accessibility-checklist.md) (2026-12-06)
- [Roles guard and decorators — accessibility checklist](docs/dec-2026-notes/043-roles-guard-and-decorators-accessibility-checklist.md) (2026-12-06)
- [Fleet module — accessibility checklist](docs/dec-2026-notes/044-fleet-module-accessibility-checklist.md) (2026-12-06)
- [Trips module — accessibility checklist](docs/dec-2026-notes/045-trips-module-accessibility-checklist.md) (2026-12-06)
- [Wallet module — accessibility checklist](docs/dec-2026-notes/046-wallet-module-accessibility-checklist.md) (2026-12-06)
- [Violations module — accessibility checklist](docs/dec-2026-notes/047-violations-module-accessibility-checklist.md) (2026-12-06)
- [Gamification module — accessibility checklist](docs/dec-2026-notes/048-gamification-module-accessibility-checklist.md) (2026-12-07)
- [Infrastructure module — accessibility checklist](docs/dec-2026-notes/049-infrastructure-module-accessibility-checklist.md) (2026-12-07)
- [Simulation module — accessibility checklist](docs/dec-2026-notes/050-simulation-module-accessibility-checklist.md) (2026-12-07)
- [Users module — accessibility checklist](docs/dec-2026-notes/051-users-module-accessibility-checklist.md) (2026-12-07)
- [Prisma database service — accessibility checklist](docs/dec-2026-notes/052-prisma-database-service-accessibility-checklist.md) (2026-12-07)
- [Admin dashboard page — accessibility checklist](docs/dec-2026-notes/053-admin-dashboard-page-accessibility-checklist.md) (2026-12-07)
- [Traffic heatmap page — accessibility checklist](docs/dec-2026-notes/054-traffic-heatmap-page-accessibility-checklist.md) (2026-12-07)
- [Signal optimization page — accessibility checklist](docs/dec-2026-notes/055-signal-optimization-page-accessibility-checklist.md) (2026-12-07)
- [EV forecasting page — accessibility checklist](docs/dec-2026-notes/056-ev-forecasting-page-accessibility-checklist.md) (2026-12-08)
- [User driving score page — accessibility checklist](docs/dec-2026-notes/057-user-driving-score-page-accessibility-checklist.md) (2026-12-08)
- [User trips page — accessibility checklist](docs/dec-2026-notes/058-user-trips-page-accessibility-checklist.md) (2026-12-08)
- [User wallet page — accessibility checklist](docs/dec-2026-notes/059-user-wallet-page-accessibility-checklist.md) (2026-12-08)
- [Frontend API client — accessibility checklist](docs/dec-2026-notes/060-frontend-api-client-accessibility-checklist.md) (2026-12-08)
- [Auth module — testing notes](docs/dec-2026-notes/061-auth-module-testing-notes.md) (2026-12-08)
- [JWT auth guard — testing notes](docs/dec-2026-notes/062-jwt-auth-guard-testing-notes.md) (2026-12-08)
- [Roles guard and decorators — testing notes](docs/dec-2026-notes/063-roles-guard-and-decorators-testing-notes.md) (2026-12-08)
- [Fleet module — testing notes](docs/dec-2026-notes/064-fleet-module-testing-notes.md) (2026-12-09)
- [Trips module — testing notes](docs/dec-2026-notes/065-trips-module-testing-notes.md) (2026-12-09)
- [Wallet module — testing notes](docs/dec-2026-notes/066-wallet-module-testing-notes.md) (2026-12-09)
- [Violations module — testing notes](docs/dec-2026-notes/067-violations-module-testing-notes.md) (2026-12-09)
- [Gamification module — testing notes](docs/dec-2026-notes/068-gamification-module-testing-notes.md) (2026-12-09)
- [Infrastructure module — testing notes](docs/dec-2026-notes/069-infrastructure-module-testing-notes.md) (2026-12-09)
- [Simulation module — testing notes](docs/dec-2026-notes/070-simulation-module-testing-notes.md) (2026-12-09)
- [Users module — testing notes](docs/dec-2026-notes/071-users-module-testing-notes.md) (2026-12-09)
- [Prisma database service — testing notes](docs/dec-2026-notes/072-prisma-database-service-testing-notes.md) (2026-12-09)
- [Admin dashboard page — testing notes](docs/dec-2026-notes/073-admin-dashboard-page-testing-notes.md) (2026-12-10)
- [Traffic heatmap page — testing notes](docs/dec-2026-notes/074-traffic-heatmap-page-testing-notes.md) (2026-12-10)
- [Signal optimization page — testing notes](docs/dec-2026-notes/075-signal-optimization-page-testing-notes.md) (2026-12-10)
- [EV forecasting page — testing notes](docs/dec-2026-notes/076-ev-forecasting-page-testing-notes.md) (2026-12-10)
- [User driving score page — testing notes](docs/dec-2026-notes/077-user-driving-score-page-testing-notes.md) (2026-12-10)
- [User trips page — testing notes](docs/dec-2026-notes/078-user-trips-page-testing-notes.md) (2026-12-10)
- [User wallet page — testing notes](docs/dec-2026-notes/079-user-wallet-page-testing-notes.md) (2026-12-10)
- [Frontend API client — testing notes](docs/dec-2026-notes/080-frontend-api-client-testing-notes.md) (2026-12-10)
- [Auth module — maintenance checklist](docs/dec-2026-notes/081-auth-module-maintenance-checklist.md) (2026-12-11)
- [JWT auth guard — maintenance checklist](docs/dec-2026-notes/082-jwt-auth-guard-maintenance-checklist.md) (2026-12-11)
- [Roles guard and decorators — maintenance checklist](docs/dec-2026-notes/083-roles-guard-and-decorators-maintenance-checklist.md) (2026-12-11)
- [Fleet module — maintenance checklist](docs/dec-2026-notes/084-fleet-module-maintenance-checklist.md) (2026-12-11)
- [Trips module — maintenance checklist](docs/dec-2026-notes/085-trips-module-maintenance-checklist.md) (2026-12-11)
- [Wallet module — maintenance checklist](docs/dec-2026-notes/086-wallet-module-maintenance-checklist.md) (2026-12-11)
- [Violations module — maintenance checklist](docs/dec-2026-notes/087-violations-module-maintenance-checklist.md) (2026-12-11)
- [Gamification module — maintenance checklist](docs/dec-2026-notes/088-gamification-module-maintenance-checklist.md) (2026-12-11)
- [Infrastructure module — maintenance checklist](docs/dec-2026-notes/089-infrastructure-module-maintenance-checklist.md) (2026-12-12)
- [Simulation module — maintenance checklist](docs/dec-2026-notes/090-simulation-module-maintenance-checklist.md) (2026-12-12)
- [Users module — maintenance checklist](docs/dec-2026-notes/091-users-module-maintenance-checklist.md) (2026-12-12)
- [Prisma database service — maintenance checklist](docs/dec-2026-notes/092-prisma-database-service-maintenance-checklist.md) (2026-12-12)
- [Admin dashboard page — maintenance checklist](docs/dec-2026-notes/093-admin-dashboard-page-maintenance-checklist.md) (2026-12-12)
- [Traffic heatmap page — maintenance checklist](docs/dec-2026-notes/094-traffic-heatmap-page-maintenance-checklist.md) (2026-12-12)
- [Signal optimization page — maintenance checklist](docs/dec-2026-notes/095-signal-optimization-page-maintenance-checklist.md) (2026-12-12)
- [EV forecasting page — maintenance checklist](docs/dec-2026-notes/096-ev-forecasting-page-maintenance-checklist.md) (2026-12-12)
- [User driving score page — maintenance checklist](docs/dec-2026-notes/097-user-driving-score-page-maintenance-checklist.md) (2026-12-13)
- [User trips page — maintenance checklist](docs/dec-2026-notes/098-user-trips-page-maintenance-checklist.md) (2026-12-13)
- [User wallet page — maintenance checklist](docs/dec-2026-notes/099-user-wallet-page-maintenance-checklist.md) (2026-12-13)
- [Frontend API client — maintenance checklist](docs/dec-2026-notes/100-frontend-api-client-maintenance-checklist.md) (2026-12-13)
