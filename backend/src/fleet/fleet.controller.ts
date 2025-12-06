import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { FleetService } from './fleet.service';
import { UserRole } from '@prisma/client';

@ApiTags('Fleet')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('fleet')
export class FleetController {
  constructor(private readonly fleetService: FleetService) {}

  @Get()
  @Roles(UserRole.ADMIN, UserRole.FLEET_MANAGER)
  @ApiOperation({ summary: 'Get all fleets' })
  async getAllFleets() {
    return this.fleetService.getAllFleets();
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.FLEET_MANAGER)
  @ApiOperation({ summary: 'Get fleet by ID' })
  async getFleetById(@Param('id') fleetId: string) {
    return this.fleetService.getFleetById(fleetId);
  }

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create new fleet (Admin only)' })
  async createFleet(
    @Body()
    body: {
      name: string;
      companyName: string;
      adminEmail: string;
    },
  ) {
    return this.fleetService.createFleet(body.name, body.companyName, body.adminEmail);
  }

  @Post(':id/members')
  @Roles(UserRole.ADMIN, UserRole.FLEET_MANAGER)
  @ApiOperation({ summary: 'Add fleet member' })
  async addFleetMember(
    @Param('id') fleetId: string,
    @Body() body: { userId: string; role?: string },
  ) {
    return this.fleetService.addFleetMember(fleetId, body.userId, body.role);
  }

  @Get(':id/analytics')
  @Roles(UserRole.ADMIN, UserRole.FLEET_MANAGER)
  @ApiOperation({ summary: 'Get fleet analytics' })
  async getFleetAnalytics(@Param('id') fleetId: string) {
    return this.fleetService.getFleetAnalytics(fleetId);
  }
}
