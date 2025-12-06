# Neuro-Transit Database Schema Documentation

## Overview
The Neuro-Transit platform uses a hybrid database approach:
- **PostgreSQL** (via Prisma) for relational data
- **MongoDB** for geo-spatial and time-series data

---

## PostgreSQL Schema (Prisma)

### User Management

#### User
Core user entity with role-based access control.

**Fields:**
- `id` - UUID, Primary Key
- `email` - Unique email address
- `password` - Bcrypt hashed password
- `role` - USER | ADMIN | EMERGENCY_SERVICE | FLEET_MANAGER
- `status` - ACTIVE | SUSPENDED | BANNED | PENDING_VERIFICATION
- `firstName`, `lastName` - User names
- `phone` - Unique phone number (optional)
- `profileImage` - Avatar URL
- `driverLicense` - Driver's license number
- `createdAt`, `updatedAt`, `lastLoginAt` - Timestamps

**Relationships:**
- One-to-One: Wallet, DriverScore, EcoPoints
- One-to-Many: Trips, Violations, VehicleInfo, SOSAlerts, CommunityReports, FamilyContacts

---

### Financial Management

#### Wallet
User's financial wallet for Pay-As-You-Drive billing.

**Key Features:**
- Real-time balance tracking
- Auto-recharge threshold system
- Transaction history
- Spending analytics

**Fields:**
- `balance` - Current wallet balance
- `autoRechargeEnabled` - Boolean flag
- `autoRechargeThreshold` - Trigger amount
- `autoRechargeAmount` - Recharge amount
- `totalSpent`, `totalRecharged` - Lifetime statistics

#### Transaction
All financial transactions (charges, recharges, refunds).

**Types:**
- TRIP_CHARGE - Deduction for trips
- WALLET_RECHARGE - Manual or auto recharge
- REFUND - Refunded amount
- REWARD_REDEMPTION - Eco-points redemption
- FINE_PAYMENT - Traffic violation payment
- AUTO_RECHARGE - Automatic wallet top-up

---

### Trip Management

#### Trip
Core trip tracking entity.

**Pay-As-You-Drive Algorithm:**
```
Cost = (baseRate × distanceKm) × congestionFactor
```

**Fields:**
- Location: `startLat`, `startLng`, `endLat`, `endLng`
- Metrics: `distanceKm`, `durationMinutes`, `averageSpeed`, `maxSpeed`
- Financial: `baseRate`, `congestionFactor`, `totalCost`
- Environmental: `carbonFootprint`, `ecoPointsEarned`
- Status: ACTIVE | COMPLETED | CANCELLED | PAUSED

#### TripTelemetry
Real-time vehicle data during trips.

**Captured Data:**
- Location (lat/lng/altitude)
- Speed, RPM, fuel/battery level
- Acceleration, braking, G-force
- Road quality (1-5 scale)

---

### Driver Scoring

#### DriverScore
Real-time driver behavior scoring system (0-100 scale).

**Score Components:**
- `speedingScore` - Penalty for overspeeding
- `brakingScore` - Harsh braking detection
- `laneDisciplineScore` - Lane change behavior
- `accelerationScore` - Smooth acceleration

**Statistics:**
- Total trips and distance
- Safe trips count
- Violations count
- City and national rankings

---

### Vehicle Management

#### VehicleInfo
User's vehicle information.

**Types:**
- CAR, MOTORCYCLE, TRUCK, BUS, EV

**EV-Specific Fields:**
- `isElectric` - Boolean flag
- `batteryCapacity` - Total capacity in kWh
- `currentRange` - Estimated range in km

#### MaintenanceAlert
Predictive maintenance alerts.

**Alert Types:**
- ENGINE_VIBRATION
- BATTERY_LOW
- SERVICE_DUE

**Severity Levels:**
- LOW, MEDIUM, HIGH, CRITICAL

---

### Violations & Enforcement

#### Violation
Automated e-challan system.

**Violation Types:**
- SPEEDING, WRONG_SIDE, RED_LIGHT
- NO_HELMET, SEAT_BELT
- DRUNK_DRIVING, GPS_SPOOFING

**Status Flow:**
PENDING → CONFIRMED → PAID/APPEALED/DISMISSED

**Features:**
- Geo-tagged evidence (lat/lng)
- Image/video evidence URLs
- Auto-generated PDF fines
- Payment tracking

---

### Emergency Services

#### SOSAlert
One-tap emergency alert system.

**Fields:**
- Location (lat/lng/address)
- Emergency type (ACCIDENT, MEDICAL, BREAKDOWN)
- Status tracking
- Response management

#### FamilyContact
Emergency contact management for SOS alerts.

---

### Gamification & Rewards

#### EcoPoints
Gamification system for eco-friendly driving.

**How to Earn:**
- Low RPM driving
- Choosing green routes
- Carpooling
- Verified community reports (Karma Points)

**Redemption Options:**
- Toll discounts
- Parking coupons
- Fuel vouchers

#### CommunityReport
Crowdsourced infrastructure reporting.

**Report Types:**
- POTHOLE
- TRAFFIC_LIGHT
- ACCIDENT
- ROAD_DAMAGE

**Verification Flow:**
PENDING → VERIFIED/REJECTED → RESOLVED

---

### Infrastructure Monitoring

#### Infrastructure
City infrastructure asset tracking.

**Types:**
- TOLL_GATE
- CAMERA
- CHARGING_STATION
- TRAFFIC_LIGHT
- PARKING_LOT

**Monitoring:**
- Online/offline status
- Capacity and current usage
- Uptime percentage
- Maintenance scheduling

#### ChargingReservation
EV charging slot reservation system.

---

### Fleet Management

#### Fleet
Corporate/logistics fleet management.

**Features:**
- Multi-vehicle tracking
- Driver behavior analytics
- Subscription management
- Company dashboards

#### FleetMembership
Driver-fleet association with roles (DRIVER, MANAGER).

---

### Traffic Analytics

#### TrafficData
Time-series traffic analytics.

**Metrics:**
- Average speed
- Vehicle count
- Congestion level (0.0-1.0)
- Predicted congestion (AI-powered)

#### RoadSegment
Road segment definitions with quality tracking.

---

### Dynamic Pricing

#### PricingConfig
Configurable pricing rules.

**Parameters:**
- Base rate per km
- Peak hour multiplier
- EV discount percentage
- Congestion multiplier
- Peak hours definition

---

## MongoDB Schemas

### LiveLocation
Real-time vehicle location tracking with 2dsphere geospatial index.

**Time-Series Configuration:**
- Time field: `timestamp`
- Meta field: `userId`
- Granularity: seconds

### TrafficHeatmap
Aggregated traffic density data for visualization.

### RoadQuality
Crowdsourced road quality data from accelerometer.

### GhostVehicle
Simulation engine's mock vehicles.

### EventLog
Time-series event logging (congestion, accidents, alerts).

---

## ER Diagram Summary

```
User
├── Wallet (1:1)
│   └── Transactions (1:N)
├── DriverScore (1:1)
├── EcoPoints (1:1)
│   └── PointRedemptions (1:N)
├── Trips (1:N)
│   ├── TripTelemetry (1:N)
│   └── RoutePoints (1:N)
├── VehicleInfo (1:N)
│   └── MaintenanceAlerts (1:N)
├── Violations (1:N)
├── SOSAlerts (1:N)
├── CommunityReports (1:N)
├── FamilyContacts (1:N)
└── FleetMemberships (1:N)

Fleet (1:N) FleetMemberships

Infrastructure (1:N) ChargingReservations
```

---

## Indexing Strategy

**High-Performance Indexes:**
1. User: email, role
2. Wallet: userId
3. Transaction: walletId, tripId, createdAt
4. Trip: userId, status, startTime
5. TripTelemetry: tripId, timestamp
6. DriverScore: userId, overallScore
7. Violation: userId, status, detectedAt
8. Infrastructure: type, status, (latitude, longitude)

**MongoDB Geospatial Indexes:**
- All location-based collections use 2dsphere indexes for radius queries

---

## Data Retention

- **TripTelemetry**: 90 days
- **LiveLocation (MongoDB)**: 7 days
- **TrafficHeatmap**: 30 days
- **EventLog**: 60 days
- **Transactions**: Indefinite
- **Violations**: 5 years (legal requirement)
