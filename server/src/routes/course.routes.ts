import { Router } from 'express';
import { getCourses, getCourseBySlug, updateCourse, deleteCourse } from '../controllers/course.controller.js';
import { authenticate, optionalAuthenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleGuard.js';

const router = Router();

router.get('/', getCourses);
router.get('/:slug', optionalAuthenticate, getCourseBySlug);
router.put('/:id', authenticate, requireRole('instructor', 'admin'), updateCourse);
router.delete('/:id', authenticate, requireRole('instructor', 'admin'), deleteCourse);

export default router;
