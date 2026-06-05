import { Router } from 'express';
import { createPlaylist, listPlaylists, getPlaylistById, updatePlaylistById, deletePlaylistById } from '../controllers/playlists.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/', authMiddleware, createPlaylist);
router.get('/', authMiddleware, listPlaylists);
router.get('/:id', authMiddleware, getPlaylistById);
router.put('/:id', authMiddleware, updatePlaylistById);
router.delete('/:id', authMiddleware, deletePlaylistById);

export default router;
