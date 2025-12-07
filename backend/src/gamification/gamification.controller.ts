import { Controller, Get, Post, Put, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { GamificationService } from './gamification.service';
import { UserRole } from '@prisma/client';

@ApiTags('Gamification')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('gamification')
export class GamificationController {
  constructor(private readonly gamificationService: GamificationService) {}

  @Get('eco-points')
  @ApiOperation({ summary: 'Get user eco points' })
  async getEcoPoints(@Request() req) {
    return this.gamificationService.getEcoPoints(req.user.id);
  }

  @Get('leaderboard')
  @ApiOperation({ summary: 'Get driver score leaderboard' })
  async getLeaderboard(@Query('limit') limit?: string) {
    return this.gamificationService.getLeaderboard(limit ? parseInt(limit) : 50);
  }

  @Post('eco-points/redeem')
  @ApiOperation({ summary: 'Redeem eco points' })
  async redeemPoints(
    @Request() req,
    @Body()
    body: {
      pointsUsed: number;
      rewardType: string;
      rewardValue: number;
    },
  ) {
    return this.gamificationService.redeemPoints(
      req.user.id,
      body.pointsUsed,
      body.rewardType,
      body.rewardValue,
    );
  }

  @Post('community-reports')
  @ApiOperation({ summary: 'Create community report' })
  async createCommunityReport(
    @Request() req,
    @Body()
    body: {
      reportType: string;
      latitude: number;
      longitude: number;
      description: string;
      imageUrl?: string;
    },
  ) {
    return this.gamificationService.createCommunityReport(
      req.user.id,
      body.reportType,
      body.latitude,
      body.longitude,
      body.description,
      body.imageUrl,
    );
  }

  @Get('community-reports')
  @ApiOperation({ summary: 'Get community reports' })
  async getCommunityReports(@Query('status') status?: string) {
    return this.gamificationService.getCommunityReports(status);
  }

  @Put('community-reports/:id/verify')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Verify community report (Admin only)' })
  async verifyCommunityReport(@Param('id') reportId: string, @Request() req) {
    return this.gamificationService.verifyCommunityReport(reportId, req.user.id);
  }
}
