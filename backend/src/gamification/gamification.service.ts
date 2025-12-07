import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';

@Injectable()
export class GamificationService {
  constructor(private prisma: PrismaService) {}

  async getEcoPoints(userId: string) {
    return this.prisma.ecoPoints.findUnique({
      where: { userId },
      include: {
        redemptions: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });
  }

  async getLeaderboard(limit = 50) {
    return this.prisma.driverScore.findMany({
      orderBy: { overallScore: 'desc' },
      take: limit,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            profileImage: true,
          },
        },
      },
    });
  }

  async redeemPoints(userId: string, pointsUsed: number, rewardType: string, rewardValue: number) {
    const ecoPoints = await this.prisma.ecoPoints.findUnique({
      where: { userId },
    });

    if (!ecoPoints) {
      throw new BadRequestException('Eco points not found');
    }

    if (ecoPoints.pointsAvailable < pointsUsed) {
      throw new BadRequestException('Insufficient eco points');
    }

    await this.prisma.$transaction([
      this.prisma.ecoPoints.update({
        where: { userId },
        data: {
          pointsAvailable: ecoPoints.pointsAvailable - pointsUsed,
          pointsRedeemed: ecoPoints.pointsRedeemed + pointsUsed,
        },
      }),
      this.prisma.pointRedemption.create({
        data: {
          ecoPointsId: ecoPoints.id,
          pointsUsed,
          rewardType,
          rewardValue,
          description: `Redeemed ${pointsUsed} points for ${rewardType}`,
        },
      }),
    ]);

    return { success: true };
  }

  async createCommunityReport(
    userId: string,
    reportType: string,
    latitude: number,
    longitude: number,
    description: string,
    imageUrl?: string,
  ) {
    const report = await this.prisma.communityReport.create({
      data: {
        userId,
        reportType,
        latitude,
        longitude,
        description,
        imageUrl,
      },
    });

    return report;
  }

  async getCommunityReports(status?: string) {
    return this.prisma.communityReport.findMany({
      where: status ? { status: status as any } : undefined,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async verifyCommunityReport(reportId: string, verifiedBy: string) {
    const report = await this.prisma.communityReport.update({
      where: { id: reportId },
      data: {
        status: 'VERIFIED',
        verifiedBy,
        verifiedAt: new Date(),
        karmaPointsEarned: 10,
      },
    });

    // Award karma points (convert to eco points)
    const ecoPoints = await this.prisma.ecoPoints.findUnique({
      where: { userId: report.userId },
    });

    if (ecoPoints) {
      await this.prisma.ecoPoints.update({
        where: { userId: report.userId },
        data: {
          totalPoints: ecoPoints.totalPoints + 10,
          pointsAvailable: ecoPoints.pointsAvailable + 10,
        },
      });
    }

    return report;
  }
}
