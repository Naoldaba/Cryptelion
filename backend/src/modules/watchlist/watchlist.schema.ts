import { z } from 'zod';

export const addWatchSchema = z.object({
  body: z.object({
    coinId: z.string().min(1),
    symbol: z.string().min(1),
    name: z.string().min(1),
    image: z.string().url().optional(),
  }),
});

export const removeWatchSchema = z.object({
  params: z.object({
    coinId: z.string().min(1),
  }),
});
