import { Router } from 'express';
import {
  getRevenueReport,
  getPendingCourses,
  updateCourseStatus,
  disbursePayout,
  getAllUsers
} from '../controllers/admin.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleGuard.js';

const router = Router();

// Admin only routes
router.use(authenticate, requireRole('admin'));

router.get('/reports/revenue', getRevenueReport);
router.get('/courses/pending', getPendingCourses);
router.patch('/courses/:id/status', updateCourseStatus);
router.post('/payouts', disbursePayout);
router.get('/users', getAllUsers);

export default router;
