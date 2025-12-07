import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';
import { TripsService } from '../trips/trips.service';
import { ViolationsService } from '../violations/violations.service';

interface GhostVehicle {
  id: string;
  latitude: number;
  longitude: number;
  speed: number;
  heading: number;
  vehicleType: string;
}

@Injectable()
export class SimulationService {
  private ghostVehicles: Map<string, GhostVehicle> = new Map();
  private simulationInterval: NodeJS.Timeout | null = null;
  private isRunning = false;

  constructor(
    private prisma: PrismaService,
    private tripsService: TripsService,
    private violationsService: ViolationsService,
  ) {}

  async startSimulation(vehicleCount = 20) {
    if (this.isRunning) {
      return { message: 'Simulation already running' };
    }

    this.isRunning = true;

    // Initialize ghost vehicles
    for (let i = 0; i < vehicleCount; i++) {
      const vehicle: GhostVehicle = {
        id: `ghost-${i}`,
        latitude: 28.6139 + (Math.random() - 0.5) * 0.1, // Delhi center ± ~5km
        longitude: 77.209 + (Math.random() - 0.5) * 0.1,
        speed: 20 + Math.random() * 60, // 20-80 km/h
        heading: Math.random() * 360,
        vehicleType: ['car', 'truck', 'bus', 'motorcycle'][Math.floor(Math.random() * 4)],
      };
      this.ghostVehicles.set(vehicle.id, vehicle);
    }

    // Update vehicles every 2 seconds
    this.simulationInterval = setInterval(() => {
      this.updateGhostVehicles();
    }, 2000);

    // Inject random scenarios
    setInterval(() => {
      this.injectRandomScenario();
    }, 10000); // Every 10 seconds

    return {
      message: 'Simulation started',
      vehicleCount: this.ghostVehicles.size,
    };
  }

  async stopSimulation() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }
    this.isRunning = false;
    this.ghostVehicles.clear();

    return { message: 'Simulation stopped' };
  }

  getGhostVehicles() {
    return Array.from(this.ghostVehicles.values());
  }

  getSimulationStatus() {
    return {
      isRunning: this.isRunning,
      vehicleCount: this.ghostVehicles.size,
      vehicles: this.getGhostVehicles(),
    };
  }

  private updateGhostVehicles() {
    this.ghostVehicles.forEach((vehicle, id) => {
      // Update position based on speed and heading
      const speedInDegreesPerSecond = (vehicle.speed / 111320) * 2; // Approximate conversion
      const deltaLat = Math.cos((vehicle.heading * Math.PI) / 180) * speedInDegreesPerSecond;
      const deltaLng = Math.sin((vehicle.heading * Math.PI) / 180) * speedInDegreesPerSecond;

      vehicle.latitude += deltaLat;
      vehicle.longitude += deltaLng;

      // Random heading changes
      if (Math.random() < 0.1) {
        vehicle.heading += (Math.random() - 0.5) * 45; // ±22.5 degrees
      }

      // Random speed changes
      if (Math.random() < 0.2) {
        vehicle.speed = Math.max(10, Math.min(80, vehicle.speed + (Math.random() - 0.5) * 20));
      }

      // Keep within bounds (Delhi area)
      vehicle.latitude = Math.max(28.4, Math.min(28.9, vehicle.latitude));
      vehicle.longitude = Math.max(76.8, Math.min(77.5, vehicle.longitude));

      this.ghostVehicles.set(id, vehicle);
    });
  }

  private async injectRandomScenario() {
    const scenarios = [
      'SUDDEN_CONGESTION',
      'ACCIDENT',
      'BATTERY_LOW',
      'SPEEDING_VIOLATION',
      'ENGINE_ALERT',
    ];

    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    const vehicle = Array.from(this.ghostVehicles.values())[
      Math.floor(Math.random() * this.ghostVehicles.size)
    ];

    if (!vehicle) return;

    console.log(`[SIMULATION] Injecting scenario: ${scenario} at ${vehicle.latitude}, ${vehicle.longitude}`);

    // Handle different scenarios
    switch (scenario) {
      case 'SUDDEN_CONGESTION':
        // Slow down nearby vehicles
        this.ghostVehicles.forEach((v) => {
          const distance = this.calculateDistance(
            vehicle.latitude,
            vehicle.longitude,
            v.latitude,
            v.longitude,
          );
          if (distance < 0.5) {
            // Within 500m
            v.speed = Math.min(v.speed, 15);
          }
        });
        break;

      case 'ACCIDENT':
        // Create event in database
        console.log('[SIMULATION] Accident event created');
        break;

      case 'BATTERY_LOW':
        console.log('[SIMULATION] Battery low alert');
        break;

      case 'SPEEDING_VIOLATION':
        // Create a speeding violation for a random user
        const users = await this.prisma.user.findMany({
          where: { role: 'USER' },
          take: 10,
        });
        if (users.length > 0) {
          const randomUser = users[Math.floor(Math.random() * users.length)];
          await this.violationsService.createViolation(
            randomUser.id,
            'SPEEDING',
            `Exceeded speed limit at ${vehicle.speed.toFixed(0)} km/h`,
            `${vehicle.latitude.toFixed(4)}, ${vehicle.longitude.toFixed(4)}`,
            vehicle.latitude,
            vehicle.longitude,
          );
          console.log(`[SIMULATION] Speeding violation created for user ${randomUser.email}`);
        }
        break;

      case 'ENGINE_ALERT':
        console.log('[SIMULATION] Engine vibration alert');
        break;
    }
  }

  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Radius of the Earth in km
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) *
        Math.cos(this.deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }

  async simulateFinancialDeduction(userId: string) {
    // Simulate wallet deduction for an active trip
    const activeTrip = await this.prisma.trip.findFirst({
      where: {
        userId,
        status: 'ACTIVE',
      },
    });

    if (activeTrip) {
      const deductionAmount = 0.5 + Math.random() * 2; // $0.5 - $2.5 per interval
      console.log(`[SIMULATION] Deducting $${deductionAmount.toFixed(2)} from user ${userId}`);
      // Actual deduction would happen in real implementation
    }
  }

  async simulateOBUData(tripId: string) {
    // Simulate On-Board Unit (OBU) data
    const mockData = {
      speed: 40 + Math.random() * 40, // 40-80 km/h
      rpm: 1500 + Math.random() * 2000, // 1500-3500 RPM
      fuelLevel: 40 + Math.random() * 60, // 40-100%
      engineTemp: 80 + Math.random() * 30, // 80-110°C
      gForce: -0.5 + Math.random() * 1, // -0.5 to 0.5 G
      latitude: 28.6139 + (Math.random() - 0.5) * 0.01,
      longitude: 77.209 + (Math.random() - 0.5) * 0.01,
    };

    await this.prisma.tripTelemetry.create({
      data: {
        tripId,
        latitude: mockData.latitude,
        longitude: mockData.longitude,
        speed: mockData.speed,
        rpm: Math.floor(mockData.rpm),
        fuelLevel: mockData.fuelLevel,
        engineTemp: Math.floor(mockData.engineTemp),
        gForce: mockData.gForce,
      },
    });

    return mockData;
  }
}
