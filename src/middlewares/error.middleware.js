import { logError } from '../logger/logger.js';

export function errorHandler(err, req, res, next) {
    logError('errorHandler', 'Erro capturado', err);

    const status = err.status || 500;
    const message = err.message || 'Erro interno do servidor';

    res.status(status).json({
        message,
    });
}

export function notFoundHandler(req, res) {
    res.status(404).json({
        message: 'Rota não encontrada',
    });
}
