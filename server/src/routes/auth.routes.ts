import { Router } from 'express';
import { register, login, phoneOtpLogin, getMe, updateProfile, deleteAccount } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/otp-login', phoneOtpLogin);
router.get('/me', authenticate, getMe);
router.put('/me', authenticate, updateProfile);
router.delete('/me', authenticate, deleteAccount);

export default router;
