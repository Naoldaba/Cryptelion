import { z } from 'zod';

export const createHoldingSchema = z.object({
  body: z.object({
    coinId: z.string().min(1),
    symbol: z.string().min(1),
    name: z.string().min(1),
    image: z.string().url().optional(),
    amount: z.number().positive(),
    buyPrice: z.number().nonnegative(),
  }),
});

export const updateHoldingSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    amount: z.number().positive().optional(),
    buyPrice: z.number().nonnegative().optional(),
  }),
});

export const idParamSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
});
