import { Router } from 'express';
import { getAllUsers, getUserById, getMyProfile, updateUserProfile, removeUser } from '../controllers/users.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', getAllUsers);
router.get('/me', authMiddleware, getMyProfile);
router.get('/:id', getUserById);
router.put('/:id', authMiddleware, updateUserProfile);
router.delete('/:id', authMiddleware, removeUser);

export default router;
