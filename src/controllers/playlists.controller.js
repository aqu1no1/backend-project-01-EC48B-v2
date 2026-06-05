import insertPlaylist from '../playlists/insert-playlist.js';
import findPlaylists from '../playlists/find-playlist.js';
import findOnePlaylist from '../playlists/find-one-playlist.js';
import updatePlaylist from '../playlists/update-playlist.js';
import deletePlaylist from '../playlists/delete-playlist.js';
import { logError, logInfo } from '../logger/logger.js';

export async function createPlaylist(req, res, next) {
    try {
        const result = await insertPlaylist({ ...req.body, userId: req.user.sub });
        logInfo('playlists.controller', `Playlist criada: ${result.insertedId}`);
        res.status(201).json({ insertedId: result.insertedId });
    } catch (err) {
        logError('playlists.controller', 'Erro ao criar playlist', err);
        next(err);
    }
}

export async function listPlaylists(req, res, next) {
    try {
        const playlists = await findPlaylists({ userId: req.user.sub });
        logInfo('playlists.controller', 'Listou playlists');
        res.json(playlists);
    } catch (err) {
        logError('playlists.controller', 'Erro ao listar playlists', err);
        next(err);
    }
}

export async function getPlaylistById(req, res, next) {
    try {
        const playlist = await findOnePlaylist(req.params.id);
        if (!playlist) return res.status(404).json({ message: 'Playlist não encontrada' });
        logInfo('playlists.controller', `Buscou playlist: ${req.params.id}`);
        res.json(playlist);
    } catch (err) {
        logError('playlists.controller', 'Erro ao buscar playlist', err);
        next(err);
    }
}

export async function updatePlaylistById(req, res, next) {
    try {
        await updatePlaylist(req.params.id, req.body);
        const playlist = await findOnePlaylist(req.params.id);
        logInfo('playlists.controller', `Atualizou playlist: ${req.params.id}`);
        res.json(playlist);
    } catch (err) {
        logError('playlists.controller', 'Erro ao atualizar playlist', err);
        next(err);
    }
}

export async function deletePlaylistById(req, res, next) {
    try {
        await deletePlaylist(req.params.id);
        logInfo('playlists.controller', `Deletou playlist: ${req.params.id}`);
        res.json({ message: 'Playlist deletada com sucesso' });
    } catch (err) {
        logError('playlists.controller', 'Erro ao deletar playlist', err);
        next(err);
    }
}
