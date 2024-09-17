import { z } from 'zod';

export const createAlertSchema = z.object({
  body: z.object({
    coinId: z.string().min(1),
    symbol: z.string().min(1),
    target: z.number().positive(),
    direction: z.enum(['above', 'below']),
  }),
});

export const idParamSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
});
