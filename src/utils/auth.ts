import jwt from 'jsonwebtoken';
import { IUser, User } from '../models/User';
import { Request } from 'express';


export const generateToken = (user: IUser) => {
  return jwt.sign({ id: user._id, username: user.username, role: user.role, email: user.email }, process.env.JWT_SECRET!, {
    expiresIn: '7d',
  });
};


export const getUserFromToken = async (req: Request) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return null;

  const token = authHeader.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
    const user = await User.findById(decoded.id);
    return user;
  } catch {
    return null;
  }
};
