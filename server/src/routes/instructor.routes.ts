import { Router } from 'express';
import {
  createCourse,
  getInstructorCourses,
  updateCurriculum,
  uploadVideoAndQueueTranscode,
  getInstructorAnalytics
} from '../controllers/instructor.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleGuard.js';

const router = Router();

// Instructor & Admin protected endpoints
router.use(authenticate, requireRole('instructor', 'admin'));

router.post('/courses', createCourse);
router.get('/courses', getInstructorCourses);
router.post('/curriculum', updateCurriculum);
router.post('/uploads/video', uploadVideoAndQueueTranscode);
router.get('/analytics', getInstructorAnalytics);

export default router;
