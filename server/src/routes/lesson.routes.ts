import { Router } from 'express';
import { getLessonStreamUrl, streamVideo } from '../controllers/lesson.controller.js';
import { authenticate } from '../middleware/auth.js';
import { verifyLessonAccess } from '../middleware/enrollmentGuard.js';

const router = Router();

// Guarded endpoint returning 5-minute signed token
router.get('/:id/stream-url', authenticate, verifyLessonAccess, getLessonStreamUrl);

// Media streaming endpoint requiring valid cryptographic token
router.get('/:id/stream', streamVideo);

export default router;
