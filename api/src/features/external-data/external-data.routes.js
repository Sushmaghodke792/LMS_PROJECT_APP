import { Router } from 'express';
import { listExternalData } from './external-data.controller.js';

const router = Router();

router.get('/', listExternalData);

export default router;
