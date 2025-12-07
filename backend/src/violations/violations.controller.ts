import { Controller, Get, Post, Put, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { ViolationsService } from './violations.service';
import { UserRole, ViolationStatus } from '@prisma/client';

@ApiTags('Violations')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('violations')
export class ViolationsController {
  constructor(private readonly violationsService: ViolationsService) {}

  @Get('my-violations')
  @ApiOperation({ summary: 'Get user violations' })
  async getUserViolations(@Request() req) {
    return this.violationsService.getUserViolations(req.user.id);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.EMERGENCY_SERVICE)
  @ApiOperation({ summary: 'Get all violations (Admin only)' })
  async getAllViolations(@Query('status') status?: ViolationStatus) {
    return this.violationsService.getAllViolations(status);
  }

  @Put(':id/status')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update violation status (Admin only)' })
  async updateViolationStatus(
    @Param('id') violationId: string,
    @Body() body: { status: ViolationStatus },
  ) {
    return this.violationsService.updateViolationStatus(violationId, body.status);
  }

  @Post(':id/pay')
  @ApiOperation({ summary: 'Mark violation as paid' })
  async markViolationPaid(@Param('id') violationId: string) {
    return this.violationsService.markViolationPaid(violationId);
  }
}
