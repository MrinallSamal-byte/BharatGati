import { Controller, Get, Post, Put, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { TripsService } from './trips.service';

@ApiTags('Trips')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('trips')
export class TripsController {
  constructor(private readonly tripsService: TripsService) {}

  @Post('start')
  @ApiOperation({ summary: 'Start a new trip' })
  async startTrip(
    @Request() req,
    @Body() body: { startLat: number; startLng: number; vehicleId?: string },
  ) {
    return this.tripsService.startTrip(req.user.id, body.startLat, body.startLng, body.vehicleId);
  }

  @Put(':id/location')
  @ApiOperation({ summary: 'Update trip location and telemetry' })
  async updateTripLocation(
    @Param('id') tripId: string,
    @Body()
    body: {
      latitude: number;
      longitude: number;
      speed: number;
      rpm?: number;
      acceleration?: number;
    },
  ) {
    return this.tripsService.updateTripLocation(
      tripId,
      body.latitude,
      body.longitude,
      body.speed,
      body.rpm,
      body.acceleration,
    );
  }

  @Post(':id/end')
  @ApiOperation({ summary: 'End a trip' })
  async endTrip(@Param('id') tripId: string) {
    return this.tripsService.endTrip(tripId);
  }

  @Get('active')
  @ApiOperation({ summary: 'Get active trip' })
  async getActiveTrip(@Request() req) {
    return this.tripsService.getActiveTrip(req.user.id);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get trip history' })
  async getTripHistory(@Request() req, @Query('limit') limit?: string) {
    return this.tripsService.getTripHistory(req.user.id, limit ? parseInt(limit) : 20);
  }

  @Post('estimate')
  @ApiOperation({ summary: 'Get trip cost estimate' })
  async getTripEstimate(
    @Body()
    body: {
      startLat: number;
      startLng: number;
      endLat: number;
      endLng: number;
    },
  ) {
    return this.tripsService.getTripEstimate(
      body.startLat,
      body.startLng,
      body.endLat,
      body.endLng,
    );
  }
}
