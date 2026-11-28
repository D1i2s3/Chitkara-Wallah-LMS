import { Router } from 'express';
import { submitAssignment, getMySubmission, gradeSubmission } from '../controllers/assignment.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleGuard.js';

const router = Router();

router.post('/:id/submit', authenticate, submitAssignment);
router.get('/:id/submission', authenticate, getMySubmission);
router.post('/grade/:submissionId', authenticate, requireRole('instructor', 'admin'), gradeSubmission);

export default router;
