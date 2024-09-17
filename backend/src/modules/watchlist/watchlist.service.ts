import { prisma } from '../../lib/prisma';

export interface WatchInput {
  coinId: string;
  symbol: string;
  name: string;
  image?: string;
}

export const watchlistService = {
  list(userId: string) {
    return prisma.watchlistItem.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  },

  add(userId: string, input: WatchInput) {
    return prisma.watchlistItem.upsert({
      where: { userId_coinId: { userId, coinId: input.coinId } },
      update: {},
      create: {
        userId,
        coinId: input.coinId,
        symbol: input.symbol,
        name: input.name,
        image: input.image ?? null,
      },
    });
  },

  async remove(userId: string, coinId: string) {
    await prisma.watchlistItem.deleteMany({ where: { userId, coinId } });
  },
};
