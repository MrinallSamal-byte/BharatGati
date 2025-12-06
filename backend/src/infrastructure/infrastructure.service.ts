import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';
import { InfrastructureType, InfrastructureStatus } from '@prisma/client';

@Injectable()
export class InfrastructureService {
  constructor(private prisma: PrismaService) {}

  async getAllInfrastructure(type?: InfrastructureType) {
    return this.prisma.infrastructure.findMany({
      where: type ? { type } : undefined,
      orderBy: { name: 'asc' },
    });
  }

  async getChargingStations(latitude?: number, longitude?: number, radius = 10) {
    // TODO: Implement geo-spatial query for nearby stations
    return this.prisma.infrastructure.findMany({
      where: {
        type: 'CHARGING_STATION',
        status: 'ONLINE',
      },
    });
  }

  async reserveChargingSlot(
    userId: string,
    infrastructureId: string,
    startTime: Date,
    endTime: Date,
    slotNumber: number,
  ) {
    return this.prisma.chargingReservation.create({
      data: {
        userId,
        infrastructureId,
        startTime,
        endTime,
        slotNumber,
      },
    });
  }

  async getUserReservations(userId: string) {
    return this.prisma.chargingReservation.findMany({
      where: { userId },
      include: {
        infrastructure: true,
      },
      orderBy: { startTime: 'desc' },
    });
  }

  async updateInfrastructureStatus(infrastructureId: string, status: InfrastructureStatus) {
    return this.prisma.infrastructure.update({
      where: { id: infrastructureId },
      data: {
        status,
        lastPingAt: new Date(),
      },
    });
  }
}
