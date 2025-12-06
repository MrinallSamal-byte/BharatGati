import { Module } from '@nestjs/common';
import { SimulationController } from './simulation.controller';
import { SimulationService } from './simulation.service';
import { PrismaService } from '../common/database/prisma.service';
import { TripsService } from '../trips/trips.service';
import { ViolationsService } from '../violations/violations.service';
import { WalletService } from '../wallet/wallet.service';

@Module({
  controllers: [SimulationController],
  providers: [
    SimulationService,
    PrismaService,
    TripsService,
    ViolationsService,
    WalletService,
  ],
  exports: [SimulationService],
})
export class SimulationModule {}
