import { Router } from 'express';
import { listCourses, createCourse, removeCourse } from './courses.controller.js';
import { authenticate, authorize } from '../../middleware/auth.js';

const router = Router();

router.get('/', listCourses);
router.post('/', authenticate, authorize('admin', 'faculty'), createCourse);
router.delete('/:id', authenticate, authorize('admin'), removeCourse);

export default router;
