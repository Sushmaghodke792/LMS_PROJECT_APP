import { Router } from 'express';
import { listFaq } from './faq.controller.js';

const router = Router();

router.get('/', listFaq);

export default router;
