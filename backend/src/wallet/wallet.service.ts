import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';

@Injectable()
export class WalletService {
  constructor(private prisma: PrismaService) {}

  async getWallet(userId: string) {
    const wallet = await this.prisma.wallet.findUnique({
      where: { userId },
      include: {
        transactions: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    return wallet;
  }

  async rechargeWallet(userId: string, amount: number, paymentGatewayRef?: string) {
    const wallet = await this.prisma.wallet.findUnique({
      where: { userId },
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    if (amount <= 0) {
      throw new BadRequestException('Amount must be positive');
    }

    const newBalance = wallet.balance + amount;

    // Update wallet and create transaction
    const [updatedWallet] = await this.prisma.$transaction([
      this.prisma.wallet.update({
        where: { userId },
        data: {
          balance: newBalance,
          totalRecharged: wallet.totalRecharged + amount,
        },
      }),
      this.prisma.transaction.create({
        data: {
          walletId: wallet.id,
          type: 'WALLET_RECHARGE',
          status: 'COMPLETED',
          amount,
          balanceBefore: wallet.balance,
          balanceAfter: newBalance,
          description: 'Wallet recharge',
          paymentGatewayRef,
        },
      }),
    ]);

    return updatedWallet;
  }

  async enableAutoRecharge(userId: string, threshold: number, amount: number) {
    return this.prisma.wallet.update({
      where: { userId },
      data: {
        autoRechargeEnabled: true,
        autoRechargeThreshold: threshold,
        autoRechargeAmount: amount,
      },
    });
  }

  async deductAmount(userId: string, amount: number, tripId?: string, description?: string) {
    const wallet = await this.prisma.wallet.findUnique({
      where: { userId },
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    if (wallet.balance < amount) {
      // Check for auto-recharge
      if (wallet.autoRechargeEnabled && wallet.balance < wallet.autoRechargeThreshold) {
        await this.rechargeWallet(userId, wallet.autoRechargeAmount, 'AUTO_RECHARGE');
      } else {
        throw new BadRequestException('Insufficient balance');
      }
    }

    const newBalance = wallet.balance - amount;

    // Update wallet and create transaction
    const [updatedWallet] = await this.prisma.$transaction([
      this.prisma.wallet.update({
        where: { userId },
        data: {
          balance: newBalance,
          totalSpent: wallet.totalSpent + amount,
        },
      }),
      this.prisma.transaction.create({
        data: {
          walletId: wallet.id,
          type: 'TRIP_CHARGE',
          status: 'COMPLETED',
          amount: -amount,
          balanceBefore: wallet.balance,
          balanceAfter: newBalance,
          description: description || 'Trip charge',
          tripId,
        },
      }),
    ]);

    return updatedWallet;
  }

  async getTransactions(userId: string, limit = 50) {
    const wallet = await this.prisma.wallet.findUnique({
      where: { userId },
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    return this.prisma.transaction.findMany({
      where: { walletId: wallet.id },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  }
}
