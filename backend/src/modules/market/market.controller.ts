import { Request, Response } from 'express';
import { marketService } from './market.service';

export const marketController = {
  async list(req: Request, res: Response) {
    const data = await marketService.list({
      vsCurrency: String(req.query.vsCurrency ?? 'usd').toLowerCase(),
      category: req.query.category ? String(req.query.category) : undefined,
      order: String(req.query.order ?? 'market_cap_desc'),
      perPage: Math.min(Number(req.query.perPage ?? 100), 250),
      page: Math.max(Number(req.query.page ?? 1), 1),
      sparkline: String(req.query.sparkline ?? 'false') === 'true',
    });
    res.json(data);
  },

  async coin(req: Request, res: Response) {
    res.json(await marketService.coin(req.params.id));
  },

  async chart(req: Request, res: Response) {
    const days = Number(req.query.days ?? 7);
    const vsCurrency = String(req.query.vsCurrency ?? 'usd').toLowerCase();
    res.json(await marketService.chart(req.params.id, vsCurrency, days));
  },

  async trending(_req: Request, res: Response) {
    res.json(await marketService.trending());
  },

  async global(_req: Request, res: Response) {
    res.json(await marketService.global());
  },

  async search(req: Request, res: Response) {
    const query = String(req.query.query ?? '').trim();
    if (!query) return res.json({ coins: [] });
    res.json(await marketService.search(query));
  },
};
