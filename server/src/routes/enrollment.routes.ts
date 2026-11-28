import { Router } from 'express';
import { createEnrollment, getMyEnrollments, getEnrolledCourseContent } from '../controllers/enrollment.controller.js';
import { authenticate } from '../middleware/auth.js';
import { verifyCourseEnrollment } from '../middleware/enrollmentGuard.js';

const router = Router();

router.post('/', authenticate, createEnrollment);
router.get('/my', authenticate, getMyEnrollments);
router.get('/learn/:courseId', authenticate, verifyCourseEnrollment, getEnrolledCourseContent);

export default router;
