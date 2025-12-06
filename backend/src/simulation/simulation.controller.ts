import { Controller, Get, Post, Delete, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { SimulationService } from './simulation.service';
import { UserRole } from '@prisma/client';

@ApiTags('Simulation')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('simulation')
export class SimulationController {
  constructor(private readonly simulationService: SimulationService) {}

  @Post('start')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Start simulation (Admin only)' })
  async startSimulation(@Body() body: { vehicleCount?: number }) {
    return this.simulationService.startSimulation(body.vehicleCount || 20);
  }

  @Delete('stop')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Stop simulation (Admin only)' })
  async stopSimulation() {
    return this.simulationService.stopSimulation();
  }

  @Get('status')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get simulation status' })
  async getSimulationStatus() {
    return this.simulationService.getSimulationStatus();
  }

  @Get('vehicles')
  @ApiOperation({ summary: 'Get ghost vehicles' })
  async getGhostVehicles() {
    return this.simulationService.getGhostVehicles();
  }

  @Post('obu-data')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Simulate OBU data' })
  async simulateOBUData(@Query('tripId') tripId: string) {
    return this.simulationService.simulateOBUData(tripId);
  }
}
