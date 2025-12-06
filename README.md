# Project: "Neuro-Transit" - AI-Powered Smart Transportation Ecosystem
# Goal: Build a Production-Grade Intelligent Transport Platform

I need you to build a comprehensive, full-stack Smart Transportation Platform. This is a massive project designed to modernize urban mobility by integrating FinTech (Pay-As-You-Drive), AI (Traffic Prediction), IoT (Vehicle Health), and Gamification.

## 1. TECH STACK (Scalable & Modern)
* **Frontend:** Next.js (React) + Tailwind CSS (Futuristic "Glassmorphism" UI).
* **Backend:** Node.js (NestJS) or Python (FastAPI) for heavy AI processing.
* **Database:** PostgreSQL (Relational Data) + MongoDB (Geo-Spatial Logs).
* **Real-Time:** Socket.io (for live tracking) + Kafka/RabbitMQ (for high throughput).
* **Maps:** Mapbox GL JS with 3D Building extrusion enabled.
* **AI/ML:** TensorFlow.js (for browser-side driver scoring) or Python microservices.

## 2. CORE ARCHITECTURE: ROLE-BASED ACCESS
* **Single Login Portal:** * User Credentials -> Redirect to `User Super-App`.
    * Admin Credentials -> Redirect to `Command Center`.
    * Emergency Services -> Redirect to `Green Corridor Interface`.
* **Security:** JWT Authentication + Role-Based Guard Middleware.

## 3. USER APP FEATURES (The "Smart Co-Pilot")
**A. Financial & Billing (FinTech)**
* **Pay-As-You-Drive (PAYD):** Real-time billing ticker ($/km). Algorithm: `Cost = (Base Rate * KM) + (Congestion Factor)`.
* **Auto-Recharge Wallet:** Threshold-based auto-top-up via mock Payment Gateway (Stripe/Razorpay).
* **Smart Estimator:** Pre-trip calculator showing Cost vs. Time vs. Carbon Footprint for different routes.

**B. Driving & Safety (Telematics)**
* **Live Driver Score:** A gauge (0-100) fluctuating based on simulated Speeding, Harsh Braking, and Lane Discipline.
* **AR Navigation Mode:** A camera view overlay with 3D arrows and "Red Zones" for high-accident areas.
* **Predictive Maintenance:** "Engine Vibration Alert" popup based on simulated OBU data.
* **SOS Panic Button:** One-tap alert that shares live coordinates with Admin & Family.

**C. Rewards & Gamification**
* **Eco-Points:** Earn points for low RPM driving and choosing "Green Routes". Redeem for toll discounts.
* **Leaderboard:** City-wide ranking of "Safest Drivers".
* **Community Reporting:** "Report Pothole" button. Verified reports earn "Karma Points".

**D. EV Companion**
* **Range Anxiety Killer:** Real-time battery prediction based on traffic.
* **Smart Charging:** Map showing available plugs + "Reserve Slot" functionality.

## 4. ADMIN DASHBOARD FEATURES (The "City Brain")
**A. Advanced Traffic Management**
* **3D Digital Twin:** Live visualization of the city with moving car particles. Color-coded roads (Green=Fast, Red=Jam).
* **AI Traffic Prediction:** Graph showing "Predicted Congestion" for the next 60 mins using Historical Data + Live inputs.
* **Smart Signal Control:** Button to activate "Green Wave" for emergency vehicles (clears traffic lights on a specific route).

**B. Revenue & Enforcement**
* **Dynamic Pricing Engine:** Sliders to adjust "Peak Hour Multiplier" or "EV Discount" in real-time.
* **Automated E-Challan:** Live feed of violations (Speeding/Wrong Side). Auto-generates PDF fines sent to User App.
* **Fraud Detection:** AI alert for "GPS Spoofing" or "Simultaneous Logins".

**C. Infrastructure Intelligence**
* **Road Quality Heatmap:** Map layer showing potholes/bad roads generated from aggregated user accelerometer data.
* **Asset Monitor:** Uptime status of all Toll Gates, Cameras, and Charging Stations.

**D. Fleet & Enterprise**
* **Corporate View:** Sub-dashboards for Logistics Companies to track their truck fleets and driver behavior.

## 5. DEVELOPMENT SIMULATION ENGINE
To facilitate rapid development and testing without requiring physical sensors immediately, you must build a robust `simulation.js` script:
1.  **Mock Traffic:** Generate 20+ "Ghost Cars" moving on the Mapbox map.
2.  **Scenario Injection:** Randomly trigger events: "Sudden Congestion", "Accident at Main St", "Battery Low".
3.  **Financial Sim:** Simulate wallet deductions every 5 seconds for active trips.
4.  **Hardware Sim:** Mock OBU data streams (Speed, RPM, G-Force) sent to the backend.

## 6. DELIVERABLES
1.  **Project Scaffold:** Complete folder structure for Monorepo (Frontend/Backend).
2.  **DB Schema:** ER Diagram for Users, Trips, Wallets, Violations, Infrastructure.
3.  **API Documentation:** Swagger/OpenAPI spec for all endpoints.
4.  **UI Components:** Reusable React components for "Speedometer", "Live Map", "Analytics Graph".

Start by defining the **Database Schema (Prisma/Mongoose)** to handle these complex relationships (Users -> Wallets -> Trips -> Violations).
