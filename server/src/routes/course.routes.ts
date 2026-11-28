import { Router } from 'express';
import { getCourses, getCourseBySlug } from '../controllers/course.controller.js';
import { optionalAuthenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', getCourses);
router.get('/:slug', optionalAuthenticate, getCourseBySlug);

export default router;
