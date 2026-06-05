import { Router } from 'express';
import { addFavorite, listFavorites, removeFavorite } from '../controllers/favorites.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/:videoId', authMiddleware, addFavorite);
router.get('/', authMiddleware, listFavorites);
router.delete('/:videoId', authMiddleware, removeFavorite);

export default router;
