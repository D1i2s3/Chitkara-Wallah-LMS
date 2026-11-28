import { Router } from 'express';
import { updateProgress } from '../controllers/progress.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/', authenticate, updateProgress);

export default router;
