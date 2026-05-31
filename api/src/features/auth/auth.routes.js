import { Router } from 'express';
import { login, register, listUsers, createUser, updateUser } from './auth.controller.js';
import { authenticate, authorize } from '../../middleware/auth.js';

const router = Router();

router.post('/login', login);
router.post('/register', register);
router.get('/users', authenticate, authorize('admin', 'faculty'), listUsers);
router.post('/users', authenticate, authorize('admin', 'faculty'), createUser);
router.put('/users/:id', authenticate, authorize('admin', 'faculty'), updateUser);

export default router;
