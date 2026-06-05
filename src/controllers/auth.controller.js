import insertUser from '../users/insert-user.js';
import authService from '../services/auth.service.js';
import { logError, logInfo } from '../logger/logger.js';

export async function register(req, res, next) {
    try {
        const result = await insertUser(req.body);
        logInfo('auth.controller', `Usuário registrado: ${req.body.email}`);
        res.status(201).json({ insertedId: result.insertedId });
    } catch (err) {
        logError('auth.controller', 'Erro ao registrar usuário', err);
        next(err);
    }
}

export async function login(req, res, next) {
    try {
        const token = await authService.login(req.body);
        logInfo('auth.controller', `Login realizado: ${req.body.email}`);
        res.json({ token });
    } catch (err) {
        logError('auth.controller', 'Erro ao efetuar login', err);
        next(err);
    }
}
