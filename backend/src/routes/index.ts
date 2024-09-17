import { Router } from 'express';
import alertsRoutes from '../modules/alerts/alerts.routes';
import authRoutes from '../modules/auth/auth.routes';
import marketRoutes from '../modules/market/market.routes';
import portfolioRoutes from '../modules/portfolio/portfolio.routes';
import watchlistRoutes from '../modules/watchlist/watchlist.routes';

const api = Router();

api.use('/market', marketRoutes);
api.use('/auth', authRoutes);
api.use('/watchlist', watchlistRoutes);
api.use('/portfolio', portfolioRoutes);
api.use('/alerts', alertsRoutes);

export default api;
