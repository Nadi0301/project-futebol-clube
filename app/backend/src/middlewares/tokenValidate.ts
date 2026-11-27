import { NextFunction, Request, Response } from 'express';
import jwtUtil from '../utils/jwtUtil';

const validateToken = async (req: Request, res: Response, next: NextFunction) => {
  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({ message: 'Token not found' });
  }
  try {
    const formatToken = authorization.split(' ')[1];
    const dataUser = jwtUtil.verify(formatToken);
    req.body.user = dataUser;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token must be a valid token' });
  }
};
export default validateToken;
