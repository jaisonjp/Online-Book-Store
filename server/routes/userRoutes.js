import express from 'express';
import { authUser, getUserProfile, registerUser, updateUserProfile, registerAdmin } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/register-admin', registerAdmin);
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);

export default router;


