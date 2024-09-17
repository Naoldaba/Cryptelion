import { AlertDirection } from '@prisma/client';
import { prisma } from '../../lib/prisma';
import { forbidden, notFound } from '../../lib/errors';
import { logger } from '../../lib/logger';
import { marketService } from '../market/market.service';

export interface AlertInput {
  coinId: string;
  symbol: string;
  target: number;
  direction: 'above' | 'below';
}

export const alertsService = {
  list(userId: string) {
    return prisma.alert.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  },

  create(userId: string, input: AlertInput) {
    return prisma.alert.create({
      data: {
        userId,
        coinId: input.coinId,
        symbol: input.symbol,
        target: input.target,
        direction: input.direction as AlertDirection,
      },
    });
  },

  async remove(userId: string, id: string) {
    const alert = await prisma.alert.findUnique({ where: { id } });
    if (!alert) throw notFound('Alert not found');
    if (alert.userId !== userId) throw forbidden();
    await prisma.alert.delete({ where: { id } });
  },

  /** Evaluate all un-triggered alerts against live prices and flag the ones that hit. */
  async evaluate() {
    const pending = await prisma.alert.findMany({ where: { triggered: false } });
    if (pending.length === 0) return 0;

    const ids = [...new Set(pending.map((a) => a.coinId))];
    const prices = await marketService.prices(ids, 'usd');

    const hit = pending.filter((a) => {
      const price = prices[a.coinId];
      if (price === undefined) return false;
      return a.direction === 'above' ? price >= a.target : price <= a.target;
    });

    if (hit.length > 0) {
      await prisma.alert.updateMany({
        where: { id: { in: hit.map((a) => a.id) } },
        data: { triggered: true },
      });
      logger.info(`Triggered ${hit.length} price alert(s)`);
    }
    return hit.length;
  },
};
