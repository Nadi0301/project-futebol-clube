import { NextFunction, Request, Response } from 'express';

const validateLogin = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  const emailRegex = /\S+@\S+\.\S+/;
  if (!email || !password) {
    return res.status(400).json({ message: 'All fields must be filled' });
  }
  if (!emailRegex.test(email) || !password) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  const validPassword = password.length >= 6;
  if (!validPassword) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  next();
};

export default validateLogin;
