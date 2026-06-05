import { Router } from 'express';
import { createVideo, listVideos, getVideoById, updateVideoById, deleteVideoById } from '../controllers/videos.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/', authMiddleware, createVideo);
router.get('/', listVideos);
router.get('/:id', getVideoById);
router.put('/:id', authMiddleware, updateVideoById);
router.delete('/:id', authMiddleware, deleteVideoById);

export default router;
