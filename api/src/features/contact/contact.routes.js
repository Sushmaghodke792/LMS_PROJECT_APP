import { Router } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler.js';
import { authenticate, authorize } from '../../middleware/auth.js';
import * as contactController from './contact.controller.js';

const router = Router();
const adminOnly = [authenticate, authorize('admin')];

router.post('/', asyncHandler(contactController.submitContact));
router.get('/', adminOnly, asyncHandler(contactController.listContacts));
router.get('/:id', adminOnly, asyncHandler(contactController.getContact));
router.put('/:id', adminOnly, asyncHandler(contactController.updateContact));
router.delete('/:id', adminOnly, asyncHandler(contactController.deleteContact));

export default router;
