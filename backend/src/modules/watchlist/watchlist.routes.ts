import { Request, Response, Router } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { authGuard } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { addWatchSchema, removeWatchSchema } from './watchlist.schema';
import { watchlistService } from './watchlist.service';

const router = Router();

router.use(authGuard);

router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    res.json(await watchlistService.list(req.user!.userId));
  }),
);

router.post(
  '/',
  validate(addWatchSchema),
  asyncHandler(async (req: Request, res: Response) => {
    res.status(201).json(await watchlistService.add(req.user!.userId, req.body));
  }),
);

router.delete(
  '/:coinId',
  validate(removeWatchSchema),
  asyncHandler(async (req: Request, res: Response) => {
    await watchlistService.remove(req.user!.userId, req.params.coinId);
    res.status(204).end();
  }),
);

export default router;
