import jwt from 'jsonwebtoken';
import { logError } from '../logger/logger.js';

export function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: 'Token não fornecido' });
        }

        const [bearer, token] = authHeader.split(' ');

        if (bearer !== 'Bearer' || !token) {
            return res.status(401).json({ message: 'Token inválido' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        logError('authMiddleware', 'Erro ao validar JWT', err);
        res.status(401).json({ message: 'Falha ao autenticar' });
    }
}
