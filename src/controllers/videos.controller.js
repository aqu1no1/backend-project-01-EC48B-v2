import insertVideo from '../videos/insert-video.js';
import findVideos from '../videos/find-video.js';
import findOneVideo from '../videos/find-one-video.js';
import updateVideo from '../videos/update-video.js';
import deleteVideo from '../videos/delete-video.js';
import { logError, logInfo } from '../logger/logger.js';

export async function createVideo(req, res, next) {
    try {
        const result = await insertVideo({ ...req.body, userId: req.user.sub });
        logInfo('videos.controller', `Vídeo criado: ${result.insertedId}`);
        res.status(201).json({ insertedId: result.insertedId });
    } catch (err) {
        logError('videos.controller', 'Erro ao criar vídeo', err);
        next(err);
    }
}

export async function listVideos(req, res, next) {
    try {
        const videos = await findVideos({});
        logInfo('videos.controller', 'Listou vídeos');
        res.json(videos);
    } catch (err) {
        logError('videos.controller', 'Erro ao listar vídeos', err);
        next(err);
    }
}

export async function getVideoById(req, res, next) {
    try {
        const video = await findOneVideo(req.params.id);
        if (!video) return res.status(404).json({ message: 'Vídeo não encontrado' });
        logInfo('videos.controller', `Buscou vídeo: ${req.params.id}`);
        res.json(video);
    } catch (err) {
        logError('videos.controller', 'Erro ao buscar vídeo', err);
        next(err);
    }
}

export async function updateVideoById(req, res, next) {
    try {
        await updateVideo(req.params.id, req.body);
        const video = await findOneVideo(req.params.id);
        logInfo('videos.controller', `Atualizou vídeo: ${req.params.id}`);
        res.json(video);
    } catch (err) {
        logError('videos.controller', 'Erro ao atualizar vídeo', err);
        next(err);
    }
}

export async function deleteVideoById(req, res, next) {
    try {
        await deleteVideo(req.params.id);
        logInfo('videos.controller', `Deletou vídeo: ${req.params.id}`);
        res.json({ message: 'Vídeo deletado com sucesso' });
    } catch (err) {
        logError('videos.controller', 'Erro ao deletar vídeo', err);
        next(err);
    }
}
