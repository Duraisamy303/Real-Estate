import express from 'express';
import authMiddleware from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';
import * as authController from '../controllers/auth.controller.js';
import { authValidation } from '../utils/joi.validation.js';

const router = express.Router();

// Public routes
router.post('/login', validate(authValidation.login, 'body'), authController.login);
router.post('/register', validate(authValidation.register, 'body'), authController.register);
router.post('/forgot-password', validate(authValidation.forgotPassword, 'body'), authController.forgotPassword);

// Protected routes
router.get('/me', authMiddleware, authController.getCurrentUser);
router.post('/logout', authMiddleware, authController.logout);
router.post('/change-password', authMiddleware, validate(authValidation.changePassword, 'body'), authController.changePassword);

export default router;
