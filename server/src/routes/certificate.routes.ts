import { Router } from 'express';
import { getCertificate } from '../controllers/certificate.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/:enrollmentId', authenticate, getCertificate);

export default router;
