import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import authRoutes from './routes/auth.routes.js';
import usersRoutes from './routes/users.routes.js';
import videosRoutes from './routes/videos.routes.js';
import playlistsRoutes from './routes/playlists.routes.js';
import favoritesRoutes from './routes/favorites.routes.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
app.use('/videos', videosRoutes);
app.use('/playlists', playlistsRoutes);
app.use('/favorites', favoritesRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
