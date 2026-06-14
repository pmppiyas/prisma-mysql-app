import catchAsync from '../../utils/catchAsync';
import { Request, Response, NextFunction } from "express"
import { UserServices } from './user.services';
import sendResponse from '../../utils/sendResponse';
import { StatusCodes } from 'http-status-codes';


const createUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await UserServices.createUser(req.body)

    sendResponse(res, {
      success: true,
      statusCode: StatusCodes.CREATED,
      message: 'Admin create successfully',
      data: result,
    });
  }
);


export const UserController = {
  createUser
}
