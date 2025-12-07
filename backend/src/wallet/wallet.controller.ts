import { Controller, Get, Post, Body, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { WalletService } from './wallet.service';

@ApiTags('Wallet')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Get()
  @ApiOperation({ summary: 'Get wallet details' })
  async getWallet(@Request() req) {
    return this.walletService.getWallet(req.user.id);
  }

  @Post('recharge')
  @ApiOperation({ summary: 'Recharge wallet' })
  async rechargeWallet(
    @Request() req,
    @Body() body: { amount: number; paymentGatewayRef?: string },
  ) {
    return this.walletService.rechargeWallet(req.user.id, body.amount, body.paymentGatewayRef);
  }

  @Post('auto-recharge')
  @ApiOperation({ summary: 'Enable/configure auto-recharge' })
  async enableAutoRecharge(
    @Request() req,
    @Body() body: { threshold: number; amount: number },
  ) {
    return this.walletService.enableAutoRecharge(req.user.id, body.threshold, body.amount);
  }

  @Get('transactions')
  @ApiOperation({ summary: 'Get transaction history' })
  async getTransactions(@Request() req, @Query('limit') limit?: string) {
    return this.walletService.getTransactions(req.user.id, limit ? parseInt(limit) : 50);
  }
}
