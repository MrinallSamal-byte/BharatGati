import { Controller, Get, Post, Put, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { InfrastructureService } from './infrastructure.service';
import { UserRole, InfrastructureType, InfrastructureStatus } from '@prisma/client';

@ApiTags('Infrastructure')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('infrastructure')
export class InfrastructureController {
  constructor(private readonly infrastructureService: InfrastructureService) {}

  @Get()
  @ApiOperation({ summary: 'Get all infrastructure' })
  async getAllInfrastructure(@Query('type') type?: InfrastructureType) {
    return this.infrastructureService.getAllInfrastructure(type);
  }

  @Get('charging-stations')
  @ApiOperation({ summary: 'Get charging stations' })
  async getChargingStations(
    @Query('latitude') latitude?: string,
    @Query('longitude') longitude?: string,
    @Query('radius') radius?: string,
  ) {
    return this.infrastructureService.getChargingStations(
      latitude ? parseFloat(latitude) : undefined,
      longitude ? parseFloat(longitude) : undefined,
      radius ? parseInt(radius) : 10,
    );
  }

  @Post('charging-stations/reserve')
  @ApiOperation({ summary: 'Reserve a charging slot' })
  async reserveChargingSlot(
    @Request() req,
    @Body()
    body: {
      infrastructureId: string;
      startTime: string;
      endTime: string;
      slotNumber: number;
    },
  ) {
    return this.infrastructureService.reserveChargingSlot(
      req.user.id,
      body.infrastructureId,
      new Date(body.startTime),
      new Date(body.endTime),
      body.slotNumber,
    );
  }

  @Get('reservations')
  @ApiOperation({ summary: 'Get user charging reservations' })
  async getUserReservations(@Request() req) {
    return this.infrastructureService.getUserReservations(req.user.id);
  }

  @Put(':id/status')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update infrastructure status (Admin only)' })
  async updateInfrastructureStatus(
    @Param('id') infrastructureId: string,
    @Body() body: { status: InfrastructureStatus },
  ) {
    return this.infrastructureService.updateInfrastructureStatus(infrastructureId, body.status);
  }
}
