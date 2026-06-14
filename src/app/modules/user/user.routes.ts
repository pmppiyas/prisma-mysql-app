import { Router } from 'express';
import { UserController } from './user.controller';
import { validateRequest } from '../../middleware/validateRequest';
import { createUserZodSchema } from './user.validation';
import { multerUpload } from '../../config/multer.config';

const router = Router();

router.post("/", multerUpload.none(), validateRequest(createUserZodSchema), UserController.createUser);

export const UserRouter: Router = router;
