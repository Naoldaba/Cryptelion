import { Request, Response, Router } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { authGuard } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import {
  createHoldingSchema,
  idParamSchema,
  updateHoldingSchema,
} from './portfolio.schema';
import { portfolioService } from './portfolio.service';

const router = Router();

router.use(authGuard);

router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    res.json(await portfolioService.list(req.user!.userId));
  }),
);

router.post(
  '/',
  validate(createHoldingSchema),
  asyncHandler(async (req: Request, res: Response) => {
    res.status(201).json(await portfolioService.create(req.user!.userId, req.body));
  }),
);

router.put(
  '/:id',
  validate(updateHoldingSchema),
  asyncHandler(async (req: Request, res: Response) => {
    res.json(await portfolioService.update(req.user!.userId, req.params.id, req.body));
  }),
);

router.delete(
  '/:id',
  validate(idParamSchema),
  asyncHandler(async (req: Request, res: Response) => {
    await portfolioService.remove(req.user!.userId, req.params.id);
    res.status(204).end();
  }),
);

export default router;
