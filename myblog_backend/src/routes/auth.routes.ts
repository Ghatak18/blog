import { Router } from 'express';
import { login, register, getProfile } from '../controllers';
import { authenticate } from '../middleware';
import { validate } from '../middleware';
import { loginSchema, registerSchema } from '../validators';

const router = Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/profile', authenticate, getProfile);

export default router;