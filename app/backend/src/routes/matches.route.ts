import { Request, Router, Response } from 'express';
import validateToken from '../middlewares/tokenValidate';
import MatchesController from '../controllers/matchesController';

const matchesController = new MatchesController();

const router = Router();

router.get(
  '/',

  (req: Request, res: Response) => matchesController.findAll(req, res),
);
router.patch(
  '/:id/finish',
  validateToken,
  (req: Request, res: Response) => matchesController.updater(req, res),
);
router.patch(
  '/:id',
  validateToken,
  (req:Request, res: Response) => matchesController.updaterMatch(req, res),
);
router.post(
  '/:id',
  validateToken,
  (req:Request, res: Response) => matchesController.updaterMatch(req, res),
);
export default router;
