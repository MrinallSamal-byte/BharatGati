import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { WalletModule } from './wallet/wallet.module';
import { TripsModule } from './trips/trips.module';
import { ViolationsModule } from './violations/violations.module';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { GamificationModule } from './gamification/gamification.module';
import { FleetModule } from './fleet/fleet.module';
import { SimulationModule } from './simulation/simulation.module';
import { PrismaService } from './common/database/prisma.service';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/neurotransit'),
    AuthModule,
    UsersModule,
    WalletModule,
    TripsModule,
    ViolationsModule,
    InfrastructureModule,
    GamificationModule,
    FleetModule,
    SimulationModule,
  ],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
