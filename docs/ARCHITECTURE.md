# Neuro-Transit System Architecture

## Overview

Neuro-Transit is a microservices-based intelligent transportation platform built with scalability, real-time performance, and security as core principles.

---

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │  User Web    │  │ Admin Panel  │  │ Mobile App   │        │
│  │  (Next.js)   │  │  (Next.js)   │  │  (Future)    │        │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘        │
│         │                  │                  │                │
│         └──────────────────┴──────────────────┘                │
│                            │                                    │
└────────────────────────────┼────────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │   API Gateway   │
                    │  (Future: NGINX)│
                    └────────┬────────┘
                             │
┌────────────────────────────┼────────────────────────────────────┐
│                     APPLICATION LAYER                           │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │              Backend Services (NestJS)                    │ │
│  ├──────────────────────────────────────────────────────────┤ │
│  │                                                           │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌────────────────┐  │ │
│  │  │    Auth     │  │    Users    │  │     Wallet     │  │ │
│  │  │  Service    │  │   Service   │  │    Service     │  │ │
│  │  └─────────────┘  └─────────────┘  └────────────────┘  │ │
│  │                                                           │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌────────────────┐  │ │
│  │  │    Trips    │  │ Violations  │  │Infrastructure  │  │ │
│  │  │  Service    │  │   Service   │  │    Service     │  │ │
│  │  └─────────────┘  └─────────────┘  └────────────────┘  │ │
│  │                                                           │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌────────────────┐  │ │
│  │  │Gamification│  │    Fleet    │  │  Simulation    │  │ │
│  │  │  Service    │  │   Service   │  │    Service     │  │ │
│  │  └─────────────┘  └─────────────┘  └────────────────┘  │ │
│  │                                                           │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │              Real-Time Layer (Socket.io)                  │ │
│  │  • Live Location Updates    • Traffic Events             │ │
│  │  • Wallet Balance Updates   • SOS Alerts                 │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────┼────────────────────────────────────┐
│                        DATA LAYER                               │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────┐        ┌─────────────────────┐       │
│  │    PostgreSQL       │        │      MongoDB        │       │
│  │   (Prisma ORM)      │        │     (Mongoose)      │       │
│  ├─────────────────────┤        ├─────────────────────┤       │
│  │ • Users             │        │ • Live Locations    │       │
│  │ • Wallets           │        │ • Traffic Heatmaps  │       │
│  │ • Trips             │        │ • Ghost Vehicles    │       │
│  │ • Violations        │        │ • Event Logs        │       │
│  │ • Infrastructure    │        │ • Road Quality      │       │
│  │ • Eco-Points        │        │                     │       │
│  │ • Fleet Data        │        │ (Geospatial Data)   │       │
│  └─────────────────────┘        └─────────────────────┘       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                     EXTERNAL SERVICES                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │   Mapbox     │  │   Stripe /   │  │    AWS S3    │        │
│  │   (Maps)     │  │  Razorpay    │  │  (Storage)   │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

### 1. Frontend Architecture (Next.js)

```
frontend/
├── App Router (Next.js 14)
├── Pages
│   ├── Landing Page
│   ├── Auth (Login/Register)
│   ├── User Dashboard
│   ├── Admin Dashboard
│   └── Fleet Dashboard
├── Components
│   ├── UI Components (Buttons, Cards, Modals)
│   ├── Map Components (Mapbox integration)
│   ├── Dashboard Widgets
│   └── Forms
├── State Management (Zustand)
│   ├── Auth Store
│   ├── Trip Store
│   └── Wallet Store
├── API Layer (Axios)
│   ├── REST API Client
│   └── WebSocket Client
└── Utilities
```

**Key Features:**
- Server-Side Rendering (SSR) for SEO
- Client-Side Rendering for dynamic pages
- Glassmorphism UI design
- Responsive mobile-first layout

---

### 2. Backend Architecture (NestJS)

```
backend/
├── Modular Structure
├── Core Modules
│   ├── Auth Module
│   │   ├── JWT Strategy
│   │   ├── Role Guards
│   │   └── Auth Controller
│   ├── Users Module
│   ├── Wallet Module
│   ├── Trips Module
│   ├── Violations Module
│   ├── Infrastructure Module
│   ├── Gamification Module
│   ├── Fleet Module
│   └── Simulation Module
├── Common
│   ├── Guards (JWT, Roles)
│   ├── Decorators
│   ├── Filters
│   └── Interceptors
├── Database
│   ├── Prisma Service
│   └── MongoDB Schemas
└── Gateway
    └── WebSocket Gateway
```

**Key Features:**
- Dependency Injection
- Module-based organization
- Swagger API documentation
- Role-based access control
- Exception filters

---

## Data Flow Diagrams

### User Trip Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Start Trip
     ▼
┌─────────────────┐
│ Frontend (Next) │
└────┬────────────┘
     │
     │ 2. POST /trips/start
     ▼
┌──────────────────┐
│  Trip Service    │◄────── Pricing Config
└────┬─────────────┘
     │
     │ 3. Create Trip Record
     ▼
┌──────────────────┐
│   PostgreSQL     │
└──────────────────┘
     │
     │ 4. Return Trip ID
     ▼
┌─────────────────┐
│   Frontend      │
└────┬────────────┘
     │
     │ 5. Send Location Updates (WebSocket)
     ▼
┌──────────────────┐
│  Socket Gateway  │
└────┬─────────────┘
     │
     │ 6. Store Telemetry
     ▼
┌──────────────────────────────┐
│ PostgreSQL      MongoDB      │
│ (TripTelemetry) (LiveLocation)
└──────────────────────────────┘
     │
     │ 7. Calculate Driver Score
     ▼
┌──────────────────┐
│  Driver Score    │
│    Service       │
└──────────────────┘
     │
     │ 8. End Trip
     ▼
┌──────────────────┐
│  Trip Service    │◄────── Calculate Cost
└────┬─────────────┘
     │
     │ 9. Deduct from Wallet
     ▼
┌──────────────────┐
│  Wallet Service  │
└────┬─────────────┘
     │
     │ 10. Award Eco-Points
     ▼
┌──────────────────┐
│  Gamification    │
│    Service       │
└──────────────────┘
```

---

### Admin Monitoring Flow

```
┌─────────┐
│  Admin  │
└────┬────┘
     │
     │ 1. Access Dashboard
     ▼
┌─────────────────┐
│ Admin Dashboard │
└────┬────────────┘
     │
     │ 2. Subscribe to Events (WebSocket)
     ▼
┌──────────────────┐
│  Socket Gateway  │
└────┬─────────────┘
     │
     │ 3. Real-time Updates
     ├──► Ghost Vehicles
     ├──► Live Traffic
     ├──► SOS Alerts
     └──► Violations
          │
          ▼
     ┌─────────────┐
     │  MongoDB    │
     │ (EventLog)  │
     └─────────────┘
```

---

## Security Architecture

### Authentication Flow

```
1. User Login
   │
   ├─► POST /auth/login
   │   └─► Email + Password
   │
2. Validate Credentials
   │
   ├─► Hash password with bcrypt
   │
3. Generate JWT
   │
   ├─► Payload: { sub: userId, email, role }
   │
4. Return Token
   │
   └─► Client stores in localStorage
       │
5. Subsequent Requests
   │
   ├─► Add Authorization: Bearer <token>
   │
6. JWT Guard
   │
   ├─► Verify token signature
   ├─► Check expiration
   └─► Extract user from payload
       │
7. Role Guard
   │
   ├─► Check user role
   └─► Allow/Deny access
```

---

## Scalability Considerations

### Horizontal Scaling

**Current State:** Monolithic NestJS app

**Future Improvements:**
1. **Microservices**: Split into independent services
   - Auth Service
   - Trip Service
   - Payment Service
   - Notification Service

2. **Load Balancer**: NGINX for request distribution

3. **Database Replication**:
   - PostgreSQL: Master-Slave replication
   - MongoDB: Replica Sets

4. **Caching Layer**: Redis for frequent queries
   - Driver scores
   - Wallet balances
   - Trip statistics

5. **Message Queue**: Kafka/RabbitMQ for async processing
   - Email notifications
   - PDF generation
   - Analytics processing

---

## Real-Time Architecture

### WebSocket Implementation

```
┌──────────┐
│ Client 1 │─┐
└──────────┘ │
             │
┌──────────┐ │     ┌────────────────┐
│ Client 2 │─┼────►│ Socket.io      │
└──────────┘ │     │ Gateway        │
             │     └────────┬───────┘
┌──────────┐ │              │
│ Client 3 │─┘              │
└──────────┘                │
                            │
                    ┌───────▼────────┐
                    │  Event Emitter │
                    └───────┬────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼────────┐  ┌───────▼────────┐  ┌──────▼──────┐
│ location:update│  │ wallet:balance │  │  sos:alert  │
└────────────────┘  └────────────────┘  └─────────────┘
```

**Events:**
- `location:update` - Live GPS coordinates
- `traffic:update` - Traffic conditions
- `violation:alert` - New violation
- `wallet:balance` - Balance change
- `sos:alert` - Emergency alert

---

## Database Schema Relationships

```
User ──1:1── Wallet ──1:N── Transaction
 │
 ├─1:1── DriverScore
 │
 ├─1:1── EcoPoints ──1:N── PointRedemption
 │
 ├─1:N── Trip ──1:N── TripTelemetry
 │            ├──1:N── RoutePoint
 │            └──1:N── Transaction
 │
 ├─1:N── VehicleInfo ──1:N── MaintenanceAlert
 │
 ├─1:N── Violation ──1:N── Transaction
 │
 ├─1:N── SOSAlert
 │
 ├─1:N── CommunityReport
 │
 └─1:N── FleetMembership ──N:1── Fleet

Infrastructure ──1:N── ChargingReservation
```

---

## Deployment Architecture

### Docker Containers

```
┌─────────────────────────────────────────┐
│           Docker Compose                │
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────┐  ┌─────────────┐     │
│  │  Frontend   │  │   Backend   │     │
│  │  (Next.js)  │  │  (NestJS)   │     │
│  │  Port 3000  │  │  Port 3001  │     │
│  └─────────────┘  └─────────────┘     │
│                                         │
│  ┌─────────────┐  ┌─────────────┐     │
│  │ PostgreSQL  │  │  MongoDB    │     │
│  │  Port 5432  │  │  Port 27017 │     │
│  └─────────────┘  └─────────────┘     │
│                                         │
└─────────────────────────────────────────┘
```

---

## Performance Optimization

### Database Optimization
1. **Indexes**: All foreign keys and frequently queried fields
2. **Query Optimization**: Select only required fields
3. **Pagination**: Limit results with cursor-based pagination
4. **Connection Pooling**: Reuse database connections

### Caching Strategy
1. **User Profile**: Cache for 5 minutes
2. **Driver Score**: Cache for 1 minute
3. **Pricing Config**: Cache for 1 hour
4. **Infrastructure Status**: Cache for 30 seconds

### API Optimization
1. **Compression**: Gzip response compression
2. **Rate Limiting**: 100 requests/minute per user
3. **CDN**: Static assets via CDN (future)

---

## Monitoring & Logging

### Logging Strategy
- **Application Logs**: Winston/Pino
- **Access Logs**: Request/response logging
- **Error Logs**: Centralized error tracking

### Metrics (Future)
- **Prometheus**: Metrics collection
- **Grafana**: Visualization dashboards
- **Alerts**: Performance degradation alerts

---

## Technology Decisions

| Requirement | Technology | Reasoning |
|------------|------------|-----------|
| Frontend Framework | Next.js | SSR, SEO, Developer experience |
| Backend Framework | NestJS | TypeScript, Modular, Scalable |
| Relational DB | PostgreSQL | ACID compliance, Complex queries |
| NoSQL DB | MongoDB | Geospatial queries, Time-series |
| ORM | Prisma | Type-safety, Migrations, DX |
| Auth | JWT | Stateless, Scalable |
| Real-time | Socket.io | Bidirectional, Auto-reconnect |
| Maps | Mapbox | 3D support, Custom styling |
| Styling | Tailwind CSS | Utility-first, Fast development |

---

## Future Enhancements

1. **Microservices Migration**: Split monolith into services
2. **Kubernetes Orchestration**: Container management
3. **Machine Learning**: AI-powered traffic prediction
4. **Mobile Apps**: Native iOS/Android apps
5. **Offline Mode**: Progressive Web App (PWA)
6. **Voice Commands**: Integration with voice assistants
7. **Blockchain**: Transparent violation records
8. **IoT Integration**: Direct OBU hardware support

---

## Conclusion

Neuro-Transit's architecture is designed for scalability, real-time performance, and security. The modular structure allows for easy maintenance and feature additions, while the hybrid database approach optimizes for both relational and geospatial data requirements.
