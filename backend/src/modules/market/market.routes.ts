import { Router } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import { marketController } from './market.controller';

const router = Router();

router.get('/coins', asyncHandler(marketController.list));
router.get('/trending', asyncHandler(marketController.trending));
router.get('/global', asyncHandler(marketController.global));
router.get('/search', asyncHandler(marketController.search));
router.get('/coins/:id', asyncHandler(marketController.coin));
router.get('/coins/:id/chart', asyncHandler(marketController.chart));

export default router;
