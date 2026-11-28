import { Router } from 'express';
import { generateAiQuestions } from '../controllers/ai.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleGuard.js';

const router = Router();

router.post('/generate-dpp', authenticate, requireRole('instructor', 'admin'), generateAiQuestions);

export default router;
