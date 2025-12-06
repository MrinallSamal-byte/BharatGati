import { Module } from '@nestjs/common';
import { TripsController } from './trips.controller';
import { TripsService } from './trips.service';
import { PrismaService } from '../common/database/prisma.service';
import { WalletService } from '../wallet/wallet.service';

@Module({
  controllers: [TripsController],
  providers: [TripsService, PrismaService, WalletService],
  exports: [TripsService],
})
export class TripsModule {}
