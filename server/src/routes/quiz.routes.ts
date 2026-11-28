import { Router } from 'express';
import { attemptQuiz } from '../controllers/quiz.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/:id/attempt', authenticate, attemptQuiz);

export default router;
