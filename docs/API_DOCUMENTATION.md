# Neuro-Transit API Documentation

## Base URL
```
http://localhost:3001/api/v1
```

## Interactive API Documentation
Swagger UI available at: `http://localhost:3001/api/docs`

---

## Authentication

All endpoints (except login/register) require JWT authentication via Bearer token.

**Header Format:**
```
Authorization: Bearer <jwt_token>
```

### POST /auth/register
Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "role": "USER"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "USER",
    "createdAt": "2024-01-01T00:00:00Z"
  },
  "accessToken": "jwt_token_here"
}
```

### POST /auth/login
Login existing user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Response:** Same as register

---

## User Management

### GET /users/profile
Get current user profile.

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "role": "USER",
  "status": "ACTIVE",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### PUT /users/profile
Update user profile.

### GET /users/driver-score
Get user's driver score.

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "overallScore": 95,
  "speedingScore": 98,
  "brakingScore": 94,
  "laneDisciplineScore": 93,
  "accelerationScore": 96,
  "totalTrips": 150,
  "totalDistance": 2500.5,
  "safeTrips": 145,
  "violations": 5,
  "cityRank": 42,
  "nationalRank": 1250
}
```

### GET /users/vehicles
Get user's registered vehicles.

---

## Wallet & Financial

### GET /wallet
Get wallet details and recent transactions.

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "balance": 1250.75,
  "autoRechargeEnabled": true,
  "autoRechargeThreshold": 100,
  "autoRechargeAmount": 500,
  "totalSpent": 3500.25,
  "totalRecharged": 4751.00,
  "currency": "USD",
  "transactions": [...]
}
```

### POST /wallet/recharge
Recharge wallet manually.

**Request Body:**
```json
{
  "amount": 500,
  "paymentGatewayRef": "stripe_payment_id"
}
```

### POST /wallet/auto-recharge
Configure auto-recharge settings.

**Request Body:**
```json
{
  "threshold": 100,
  "amount": 500
}
```

### GET /wallet/transactions?limit=50
Get transaction history.

---

## Trip Management

### POST /trips/start
Start a new trip.

**Request Body:**
```json
{
  "startLat": 28.6139,
  "startLng": 77.2090,
  "vehicleId": "uuid"
}
```

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "status": "ACTIVE",
  "startLat": 28.6139,
  "startLng": 77.2090,
  "baseRate": 0.5,
  "startTime": "2024-01-01T10:00:00Z"
}
```

### PUT /trips/:id/location
Update trip location and telemetry.

**Request Body:**
```json
{
  "latitude": 28.6150,
  "longitude": 77.2100,
  "speed": 45.5,
  "rpm": 2000,
  "acceleration": 0.5
}
```

### POST /trips/:id/end
End an active trip.

**Response:**
```json
{
  "id": "uuid",
  "status": "COMPLETED",
  "distanceKm": 15.5,
  "durationMinutes": 35,
  "totalCost": 11.63,
  "congestionFactor": 1.2,
  "ecoPointsEarned": 5,
  "carbonFootprint": 1.86
}
```

### GET /trips/active
Get current active trip.

### GET /trips/history?limit=20
Get trip history.

### POST /trips/estimate
Get trip cost estimate.

**Request Body:**
```json
{
  "startLat": 28.6139,
  "startLng": 77.2090,
  "endLat": 28.7041,
  "endLng": 77.1025
}
```

**Response:**
```json
{
  "distanceKm": 15.5,
  "estimatedCost": 11.63,
  "estimatedTimeMinutes": 25,
  "carbonFootprintKg": 1.86
}
```

---

## Violations & E-Challan

### GET /violations/my-violations
Get user's violations.

**Response:**
```json
[
  {
    "id": "uuid",
    "type": "SPEEDING",
    "status": "PENDING",
    "description": "Exceeded speed limit at 85 km/h",
    "location": "Main Street",
    "latitude": 28.6139,
    "longitude": 77.2090,
    "fineAmount": 150,
    "isPaid": false,
    "detectedBy": "CAMERA_001",
    "detectedAt": "2024-01-01T10:00:00Z"
  }
]
```

### GET /violations (Admin only)
Get all violations with optional status filter.

**Query Params:**
- `status`: PENDING | CONFIRMED | PAID | APPEALED | DISMISSED

### PUT /violations/:id/status (Admin only)
Update violation status.

### POST /violations/:id/pay
Mark violation as paid.

---

## Infrastructure

### GET /infrastructure
Get all infrastructure assets.

**Query Params:**
- `type`: TOLL_GATE | CAMERA | CHARGING_STATION | TRAFFIC_LIGHT | PARKING_LOT

### GET /infrastructure/charging-stations
Get EV charging stations.

**Query Params:**
- `latitude`: User's latitude
- `longitude`: User's longitude
- `radius`: Search radius in km (default: 10)

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "FastCharge Station Alpha",
    "type": "CHARGING_STATION",
    "status": "ONLINE",
    "latitude": 28.6139,
    "longitude": 77.2090,
    "availablePlugs": 5,
    "plugTypes": ["Type 2", "CCS"],
    "capacity": 8,
    "currentUsage": 3
  }
]
```

### POST /infrastructure/charging-stations/reserve
Reserve a charging slot.

**Request Body:**
```json
{
  "infrastructureId": "uuid",
  "startTime": "2024-01-01T14:00:00Z",
  "endTime": "2024-01-01T15:30:00Z",
  "slotNumber": 3
}
```

### GET /infrastructure/reservations
Get user's charging reservations.

### PUT /infrastructure/:id/status (Admin only)
Update infrastructure status.

---

## Gamification

### GET /gamification/eco-points
Get user's eco points and redemption history.

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "totalPoints": 1250,
  "pointsRedeemed": 500,
  "pointsAvailable": 750,
  "greenRoutesUsed": 45,
  "lowRPMTrips": 120,
  "carPoolTrips": 15,
  "level": 5,
  "nextLevelPoints": 1500,
  "redemptions": [...]
}
```

### GET /gamification/leaderboard?limit=50
Get driver score leaderboard.

**Response:**
```json
[
  {
    "id": "uuid",
    "userId": "uuid",
    "overallScore": 98,
    "totalTrips": 250,
    "totalDistance": 5000,
    "user": {
      "id": "uuid",
      "firstName": "John",
      "lastName": "Doe",
      "profileImage": "url"
    }
  }
]
```

### POST /gamification/eco-points/redeem
Redeem eco points for rewards.

**Request Body:**
```json
{
  "pointsUsed": 100,
  "rewardType": "TOLL_DISCOUNT",
  "rewardValue": 5.00
}
```

### POST /gamification/community-reports
Report infrastructure issues (potholes, etc.).

**Request Body:**
```json
{
  "reportType": "POTHOLE",
  "latitude": 28.6139,
  "longitude": 77.2090,
  "description": "Large pothole on Main Street",
  "imageUrl": "url_to_image"
}
```

### GET /gamification/community-reports?status=PENDING
Get community reports.

### PUT /gamification/community-reports/:id/verify (Admin only)
Verify a community report (awards karma points).

---

## Fleet Management

### GET /fleet (Admin/Fleet Manager)
Get all fleets.

### GET /fleet/:id (Admin/Fleet Manager)
Get fleet details with members.

### POST /fleet (Admin only)
Create new fleet.

**Request Body:**
```json
{
  "name": "Express Logistics Fleet",
  "companyName": "Express Logistics Inc.",
  "adminEmail": "admin@express.com"
}
```

### POST /fleet/:id/members (Admin/Fleet Manager)
Add member to fleet.

**Request Body:**
```json
{
  "userId": "uuid",
  "role": "DRIVER"
}
```

### GET /fleet/:id/analytics (Admin/Fleet Manager)
Get fleet analytics.

**Response:**
```json
{
  "totalDrivers": 25,
  "totalTrips": 1500,
  "totalDistance": 25000,
  "totalViolations": 10,
  "averageDriverScore": 92,
  "drivers": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "trips": 150,
      "distance": 2500,
      "violations": 2,
      "driverScore": 95
    }
  ]
}
```

---

## Simulation (Development/Testing)

### POST /simulation/start (Admin only)
Start traffic simulation.

**Request Body:**
```json
{
  "vehicleCount": 20
}
```

### DELETE /simulation/stop (Admin only)
Stop simulation.

### GET /simulation/status (Admin only)
Get simulation status and vehicle count.

### GET /simulation/vehicles
Get ghost vehicle positions.

**Response:**
```json
[
  {
    "id": "ghost-0",
    "latitude": 28.6139,
    "longitude": 77.2090,
    "speed": 45.5,
    "heading": 90,
    "vehicleType": "car"
  }
]
```

### POST /simulation/obu-data?tripId=uuid (Admin only)
Simulate OBU (On-Board Unit) data for a trip.

---

## Error Responses

All endpoints follow consistent error format:

```json
{
  "statusCode": 400,
  "message": "Error message here",
  "error": "Bad Request"
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

---

## Rate Limiting

- Standard endpoints: 100 requests/minute
- Auth endpoints: 10 requests/minute
- Location updates: 1000 requests/minute

---

## WebSocket Events (Socket.io)

### Connection
```javascript
const socket = io('http://localhost:3002', {
  auth: { token: jwt_token }
});
```

### Events

**Client → Server:**
- `location:update` - Send live location
- `trip:telemetry` - Send vehicle telemetry

**Server → Client:**
- `traffic:update` - Traffic condition updates
- `violation:alert` - New violation alert
- `wallet:balance` - Balance update
- `sos:alert` - Emergency alert (for admins)
- `ghost:vehicles` - Simulation vehicle updates
