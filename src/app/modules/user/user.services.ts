import prisma from '../../config/prisma.config';
import { IUser } from './user.interface';

const createUser = async (payload: Partial<IUser>) => {
  return await prisma.user.create({
    data: payload
  })
};

export const UserServices = {
  createUser,
};
