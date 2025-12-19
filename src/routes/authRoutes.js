import express from 'express';
import { signup, login, getAllUsersPublic } from '../controller/authController.js';
import { protect, authorize } from '../utils/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/signup', signup);
router.post('/login', login);
router.get('/users/public', getAllUsersPublic);

// Protected routes
// router.get('/users', protect, authorize('admin'), getAllUsers);

export default router;