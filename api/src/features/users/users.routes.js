import { Router } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler.js';
import * as usersController from './users.controller.js';

const router = Router();

router.get('/', asyncHandler(usersController.listUsers));
router.post('/', asyncHandler(usersController.createUser));
router.put('/:id', asyncHandler(usersController.updateUser));
router.delete('/:id', asyncHandler(usersController.deleteUser));

export default router;
