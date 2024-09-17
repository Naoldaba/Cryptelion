import { Request, Response, Router } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { authGuard } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { createAlertSchema, idParamSchema } from './alerts.schema';
import { alertsService } from './alerts.service';

const router = Router();

router.use(authGuard);

router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    res.json(await alertsService.list(req.user!.userId));
  }),
);

router.post(
  '/',
  validate(createAlertSchema),
  asyncHandler(async (req: Request, res: Response) => {
    res.status(201).json(await alertsService.create(req.user!.userId, req.body));
  }),
);

router.delete(
  '/:id',
  validate(idParamSchema),
  asyncHandler(async (req: Request, res: Response) => {
    await alertsService.remove(req.user!.userId, req.params.id);
    res.status(204).end();
  }),
);

export default router;
