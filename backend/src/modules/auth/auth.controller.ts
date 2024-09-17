import { Request, Response } from 'express';
import { authService } from './auth.service';

export const authController = {
  async register(req: Request, res: Response) {
    const { email, password, name } = req.body;
    const result = await authService.register(email, password, name);
    res.status(201).json(result);
  },

  async login(req: Request, res: Response) {
    const { email, password } = req.body;
    res.json(await authService.login(email, password));
  },

  async me(req: Request, res: Response) {
    res.json(await authService.me(req.user!.userId));
  },
};
