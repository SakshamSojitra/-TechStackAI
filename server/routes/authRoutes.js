import { Router } from 'express';
import passport from 'passport';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { forgotPassword, googleCallback, login, loginSchema, logout, me, register, registerSchema, resetPassword } from '../controllers/authController.js';
import { isGoogleOAuthEnabled } from '../config/passport.js';

const router = Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post('/logout', logout);
router.get('/me', protect, me);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

if (isGoogleOAuthEnabled()) {
	router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }));
	router.get('/google/callback', passport.authenticate('google', { session: false, failureRedirect: '/login' }), googleCallback);
} else {
	router.get('/google', (_request, response) => {
		response.status(503).json({ success: false, message: 'Google OAuth is not configured' });
	});

	router.get('/google/callback', (_request, response) => {
		response.status(503).json({ success: false, message: 'Google OAuth is not configured' });
	});
}

export default router;
