import { Request, Router, Response } from 'express';
import LoginController from '../controllers/loginControler';
import validateLogin from '../middlewares/loginValidate';
import validateToken from '../middlewares/tokenValidate';

const loginController = new LoginController();

const router = Router();

router.post('/', validateLogin, (req: Request, res: Response) => loginController.login(req, res));
router.get(
  '/role',
  validateToken,
  (req: Request, res: Response) => loginController.role(req, res),
);

export default router;
