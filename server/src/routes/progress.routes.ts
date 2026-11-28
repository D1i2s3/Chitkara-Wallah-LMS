import { Router } from 'express';
import { updateProgress, getCourseProgress } from '../controllers/progress.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/', authenticate, updateProgress);
router.get('/:courseId', authenticate, getCourseProgress);

export default router;
