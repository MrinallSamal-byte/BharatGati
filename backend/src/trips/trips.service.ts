import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';
import { WalletService } from '../wallet/wallet.service';

@Injectable()
export class TripsService {
  constructor(
    private prisma: PrismaService,
    private walletService: WalletService,
  ) {}

  async startTrip(userId: string, startLat: number, startLng: number, vehicleId?: string) {
    // Get pricing config
    const pricingConfig = await this.prisma.pricingConfig.findFirst({
      where: { isActive: true },
    });

    const baseRate = pricingConfig?.baseRatePerKm || 0.5;

    const trip = await this.prisma.trip.create({
      data: {
        userId,
        vehicleId,
        startLat,
        startLng,
        baseRate,
        status: 'ACTIVE',
      },
    });

    return trip;
  }

  async updateTripLocation(
    tripId: string,
    latitude: number,
    longitude: number,
    speed: number,
    rpm?: number,
    acceleration?: number,
  ) {
    // Add telemetry data
    await this.prisma.tripTelemetry.create({
      data: {
        tripId,
        latitude,
        longitude,
        speed,
        rpm,
        acceleration,
      },
    });

    // Update driver score based on behavior
    const trip = await this.prisma.trip.findUnique({
      where: { id: tripId },
      include: { user: true },
    });

    if (trip) {
      await this.updateDriverScore(trip.userId, speed, acceleration, rpm);
    }

    return { success: true };
  }

  async endTrip(tripId: string) {
    const trip = await this.prisma.trip.findUnique({
      where: { id: tripId },
      include: {
        telemetryData: true,
      },
    });

    if (!trip) {
      throw new NotFoundException('Trip not found');
    }

    // Calculate total distance and cost
    const distanceKm = this.calculateDistance(trip.telemetryData);
    const durationMinutes = Math.floor(
      (new Date().getTime() - trip.startTime.getTime()) / 60000,
    );

    // Get congestion factor (mock for now)
    const congestionFactor = this.getCongestionFactor();

    // Calculate cost: Cost = (Base Rate * KM) × (Congestion Factor)
    // Ensure distance is positive to prevent incorrect billing
    const totalCost = trip.baseRate * Math.max(0, distanceKm) * congestionFactor;

    // Calculate eco points
    const ecoPointsEarned = this.calculateEcoPoints(trip.telemetryData);

    // Update trip
    const updatedTrip = await this.prisma.trip.update({
      where: { id: tripId },
      data: {
        status: 'COMPLETED',
        endTime: new Date(),
        distanceKm,
        durationMinutes,
        totalCost,
        congestionFactor,
        ecoPointsEarned,
      },
    });

    // Deduct from wallet
    try {
      await this.walletService.deductAmount(
        trip.userId,
        totalCost,
        tripId,
        `Trip charge: ${distanceKm.toFixed(2)} km`,
      );
    } catch (error) {
      console.error('Failed to deduct amount:', error);
    }

    // Award eco points
    if (ecoPointsEarned > 0) {
      await this.awardEcoPoints(trip.userId, ecoPointsEarned);
    }

    // Update driver score statistics
    const driverScore = await this.prisma.driverScore.findUnique({
      where: { userId: trip.userId },
    });

    if (driverScore) {
      await this.prisma.driverScore.update({
        where: { userId: trip.userId },
        data: {
          totalTrips: driverScore.totalTrips + 1,
          totalDistance: driverScore.totalDistance + distanceKm,
        },
      });
    }

    return updatedTrip;
  }

  async getActiveTrip(userId: string) {
    return this.prisma.trip.findFirst({
      where: {
        userId,
        status: 'ACTIVE',
      },
      include: {
        telemetryData: {
          orderBy: { timestamp: 'desc' },
          take: 10,
        },
      },
    });
  }

  async getTripHistory(userId: string, limit = 20) {
    return this.prisma.trip.findMany({
      where: { userId },
      orderBy: { startTime: 'desc' },
      take: limit,
    });
  }

  async getTripEstimate(startLat: number, startLng: number, endLat: number, endLng: number) {
    // Simple distance calculation (mock)
    const distanceKm = this.calculateDistanceBetweenCoords(startLat, startLng, endLat, endLng);

    const pricingConfig = await this.prisma.pricingConfig.findFirst({
      where: { isActive: true },
    });

    const baseRate = pricingConfig?.baseRatePerKm || 0.5;
    const congestionFactor = 1.2; // Mock

    const estimatedCost = baseRate * distanceKm * congestionFactor;
    const estimatedTime = Math.ceil((distanceKm / 40) * 60); // Assuming 40 km/h average
    const carbonFootprint = distanceKm * 0.12; // Mock: 0.12 kg CO2 per km

    return {
      distanceKm: parseFloat(distanceKm.toFixed(2)),
      estimatedCost: parseFloat(estimatedCost.toFixed(2)),
      estimatedTimeMinutes: estimatedTime,
      carbonFootprintKg: parseFloat(carbonFootprint.toFixed(2)),
    };
  }

  private calculateDistance(telemetryData: any[]): number {
    if (!telemetryData || telemetryData.length < 2) {
      return 0;
    }

    let totalDistance = 0;
    for (let i = 1; i < telemetryData.length; i++) {
      const prev = telemetryData[i - 1];
      const curr = telemetryData[i];
      totalDistance += this.calculateDistanceBetweenCoords(
        prev.latitude,
        prev.longitude,
        curr.latitude,
        curr.longitude,
      );
    }

    return totalDistance;
  }

  private calculateDistanceBetweenCoords(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ): number {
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

  private getCongestionFactor(): number {
    // Mock congestion factor based on time of day
    const hour = new Date().getHours();
    if ((hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 19)) {
      return 1.5; // Peak hours
    }
    return 1.0;
  }

  private calculateEcoPoints(telemetryData: any[]): number {
    if (!telemetryData || telemetryData.length === 0) {
      return 0;
    }

    let points = 0;
    for (const data of telemetryData) {
      // Award points for low speed (eco-friendly driving)
      if (data.speed < 60) {
        points += 1;
      }
      // Award points for low RPM
      if (data.rpm && data.rpm < 2500) {
        points += 2;
      }
    }

    return Math.floor(points / 10); // Convert to eco points
  }

  private async awardEcoPoints(userId: string, points: number) {
    const ecoPoints = await this.prisma.ecoPoints.findUnique({
      where: { userId },
    });

    if (ecoPoints) {
      const newTotal = ecoPoints.totalPoints + points;
      const newAvailable = ecoPoints.pointsAvailable + points;

      await this.prisma.ecoPoints.update({
        where: { userId },
        data: {
          totalPoints: newTotal,
          pointsAvailable: newAvailable,
        },
      });
    }
  }

  private async updateDriverScore(
    userId: string,
    speed: number,
    acceleration?: number,
    rpm?: number,
  ) {
    const driverScore = await this.prisma.driverScore.findUnique({
      where: { userId },
    });

    if (!driverScore) {
      return;
    }

    let speedingPenalty = 0;
    let accelerationPenalty = 0;

    // Check for speeding (assume speed limit of 60 km/h)
    if (speed > 80) {
      speedingPenalty = 2;
    } else if (speed > 70) {
      speedingPenalty = 1;
    }

    // Check for harsh acceleration
    if (acceleration && Math.abs(acceleration) > 3) {
      accelerationPenalty = 1;
    }

    // Update scores (decrease by penalties)
    const newSpeedingScore = Math.max(0, driverScore.speedingScore - speedingPenalty);
    const newAccelerationScore = Math.max(0, driverScore.accelerationScore - accelerationPenalty);

    // Calculate overall score (average of components)
    const overallScore = Math.floor(
      (newSpeedingScore +
        driverScore.brakingScore +
        driverScore.laneDisciplineScore +
        newAccelerationScore) /
        4,
    );

    await this.prisma.driverScore.update({
      where: { userId },
      data: {
        speedingScore: newSpeedingScore,
        accelerationScore: newAccelerationScore,
        overallScore,
        lastCalculated: new Date(),
      },
    });
  }
}
