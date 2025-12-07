import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';

@Injectable()
export class FleetService {
  constructor(private prisma: PrismaService) {}

  async getAllFleets() {
    return this.prisma.fleet.findMany({
      include: {
        memberships: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  async getFleetById(fleetId: string) {
    return this.prisma.fleet.findUnique({
      where: { id: fleetId },
      include: {
        memberships: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                driverScore: true,
                vehicleInfo: true,
              },
            },
          },
        },
      },
    });
  }

  async createFleet(name: string, companyName: string, adminEmail: string) {
    return this.prisma.fleet.create({
      data: {
        name,
        companyName,
        adminEmail,
      },
    });
  }

  async addFleetMember(fleetId: string, userId: string, role = 'DRIVER') {
    return this.prisma.fleetMembership.create({
      data: {
        fleetId,
        userId,
        role,
      },
    });
  }

  async getFleetAnalytics(fleetId: string) {
    const fleet = await this.prisma.fleet.findUnique({
      where: { id: fleetId },
      include: {
        memberships: {
          include: {
            user: {
              include: {
                driverScore: true,
                trips: {
                  where: { status: 'COMPLETED' },
                },
                violations: true,
              },
            },
          },
        },
      },
    });

    if (!fleet) {
      return null;
    }

    const analytics = {
      totalDrivers: fleet.memberships.length,
      totalTrips: 0,
      totalDistance: 0,
      totalViolations: 0,
      averageDriverScore: 0,
      drivers: [] as any[],
    };

    fleet.memberships.forEach((membership) => {
      const user = membership.user;
      const trips = user.trips.length;
      const distance = user.trips.reduce((sum, trip) => sum + trip.distanceKm, 0);

      analytics.totalTrips += trips;
      analytics.totalDistance += distance;
      analytics.totalViolations += user.violations.length;

      if (user.driverScore) {
        analytics.averageDriverScore += user.driverScore.overallScore;
      }

      analytics.drivers.push({
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        trips,
        distance,
        violations: user.violations.length,
        driverScore: user.driverScore?.overallScore || 0,
      });
    });

    if (fleet.memberships.length > 0) {
      analytics.averageDriverScore = Math.floor(
        analytics.averageDriverScore / fleet.memberships.length,
      );
    }

    return analytics;
  }
}
