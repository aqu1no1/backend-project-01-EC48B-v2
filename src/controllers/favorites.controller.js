import insertFavorite from '../favorites/insert-favorite.js';
import findFavorites from '../favorites/find-favorite.js';
import deleteFavorite from '../favorites/delete-favorite.js';
import { logError, logInfo } from '../logger/logger.js';

export async function addFavorite(req, res, next) {
    try {
        const result = await insertFavorite({ userId: req.user.sub, videoId: req.params.videoId });
        if (result === null) {
            logInfo('favorites.controller', `Favorito já existente: ${req.params.videoId}`);
            return res.status(200).json({ message: 'Vídeo já está nos favoritos' });
        }
        logInfo('favorites.controller', `Favorito adicionado: ${req.params.videoId}`);
        res.status(201).json({ insertedId: result.insertedId });
    } catch (err) {
        logError('favorites.controller', 'Erro ao adicionar favorito', err);
        next(err);
    }
}

export async function listFavorites(req, res, next) {
    try {
        const favoritos = await findFavorites(req.user.sub);
        logInfo('favorites.controller', 'Listou favoritos');
        res.json(favoritos);
    } catch (err) {
        logError('favorites.controller', 'Erro ao listar favoritos', err);
        next(err);
    }
}

export async function removeFavorite(req, res, next) {
    try {
        await deleteFavorite({ userId: req.user.sub, videoId: req.params.videoId });
        logInfo('favorites.controller', `Favorito removido: ${req.params.videoId}`);
        res.json({ message: 'Favorito removido com sucesso' });
    } catch (err) {
        logError('favorites.controller', 'Erro ao remover favorito', err);
        next(err);
    }
}
