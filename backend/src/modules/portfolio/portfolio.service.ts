import { prisma } from '../../lib/prisma';
import { forbidden, notFound } from '../../lib/errors';
import { marketService } from '../market/market.service';

export interface HoldingInput {
  coinId: string;
  symbol: string;
  name: string;
  image?: string;
  amount: number;
  buyPrice: number;
}

export const portfolioService = {
  async list(userId: string) {
    const holdings = await prisma.portfolioHolding.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    const ids = [...new Set(holdings.map((h) => h.coinId))];
    const prices = await marketService.prices(ids, 'usd');

    const enriched = holdings.map((h) => {
      const currentPrice = prices[h.coinId] ?? 0;
      const currentValue = currentPrice * h.amount;
      const cost = h.buyPrice * h.amount;
      const profit = currentValue - cost;
      const profitPct = cost > 0 ? (profit / cost) * 100 : 0;
      return { ...h, currentPrice, currentValue, cost, profit, profitPct };
    });

    const totalValue = enriched.reduce((s, h) => s + h.currentValue, 0);
    const totalCost = enriched.reduce((s, h) => s + h.cost, 0);
    const totalProfit = totalValue - totalCost;
    const totalProfitPct = totalCost > 0 ? (totalProfit / totalCost) * 100 : 0;

    return {
      holdings: enriched,
      summary: { totalValue, totalCost, totalProfit, totalProfitPct },
    };
  },

  create(userId: string, input: HoldingInput) {
    return prisma.portfolioHolding.create({
      data: {
        userId,
        coinId: input.coinId,
        symbol: input.symbol,
        name: input.name,
        image: input.image ?? null,
        amount: input.amount,
        buyPrice: input.buyPrice,
      },
    });
  },

  async update(userId: string, id: string, data: { amount?: number; buyPrice?: number }) {
    const holding = await prisma.portfolioHolding.findUnique({ where: { id } });
    if (!holding) throw notFound('Holding not found');
    if (holding.userId !== userId) throw forbidden();
    return prisma.portfolioHolding.update({ where: { id }, data });
  },

  async remove(userId: string, id: string) {
    const holding = await prisma.portfolioHolding.findUnique({ where: { id } });
    if (!holding) throw notFound('Holding not found');
    if (holding.userId !== userId) throw forbidden();
    await prisma.portfolioHolding.delete({ where: { id } });
  },
};
