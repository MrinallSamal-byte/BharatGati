import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';
import { ViolationType, ViolationStatus } from '@prisma/client';

@Injectable()
export class ViolationsService {
  constructor(private prisma: PrismaService) {}

  async createViolation(
    userId: string,
    type: ViolationType,
    description: string,
    location?: string,
    latitude?: number,
    longitude?: number,
    fineAmount?: number,
  ) {
    const defaultFines = {
      SPEEDING: 150,
      WRONG_SIDE: 200,
      RED_LIGHT: 100,
      NO_HELMET: 500,
      SEAT_BELT: 100,
      DRUNK_DRIVING: 2000,
      GPS_SPOOFING: 500,
      OTHER: 100,
    };

    const violation = await this.prisma.violation.create({
      data: {
        userId,
        type,
        description,
        location,
        latitude,
        longitude,
        fineAmount: fineAmount || defaultFines[type] || 100,
        detectedBy: 'AI_SYSTEM',
      },
    });

    // Update driver score violations count
    const driverScore = await this.prisma.driverScore.findUnique({
      where: { userId },
    });

    if (driverScore) {
      await this.prisma.driverScore.update({
        where: { userId },
        data: {
          violations: driverScore.violations + 1,
        },
      });
    }

    return violation;
  }

  async getUserViolations(userId: string) {
    return this.prisma.violation.findMany({
      where: { userId },
      orderBy: { detectedAt: 'desc' },
    });
  }

  async getAllViolations(status?: ViolationStatus) {
    return this.prisma.violation.findMany({
      where: status ? { status } : undefined,
      orderBy: { detectedAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async updateViolationStatus(violationId: string, status: ViolationStatus) {
    return this.prisma.violation.update({
      where: { id: violationId },
      data: { status },
    });
  }

  async markViolationPaid(violationId: string) {
    return this.prisma.violation.update({
      where: { id: violationId },
      data: {
        isPaid: true,
        paidAt: new Date(),
        status: 'PAID',
      },
    });
  }
}
