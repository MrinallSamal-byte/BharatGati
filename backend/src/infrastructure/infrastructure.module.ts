import { Module } from '@nestjs/common';
import { InfrastructureController } from './infrastructure.controller';
import { InfrastructureService } from './infrastructure.service';
import { PrismaService } from '../common/database/prisma.service';

@Module({
  controllers: [InfrastructureController],
  providers: [InfrastructureService, PrismaService],
  exports: [InfrastructureService],
})
export class InfrastructureModule {}
