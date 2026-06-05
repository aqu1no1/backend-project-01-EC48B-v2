import loginFunc from '../login/login.js';
import jwt from 'jsonwebtoken';
import 'dotenv/config';
import { logError, logInfo } from '../logger/logger.js';

async function login({ email, password }) {
    if (!email || !password) throw new Error('Email e senha são obrigatórios');

    try {
        const user = await loginFunc({ email, password });

        const payload = { sub: user._id, email: user.email, name: user.name };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

        logInfo('auth.service', `Token gerado para usuário: ${user.email}`);
        return token;
    } catch (err) {
        logError('auth.service', 'Erro ao gerar token', err);
        throw err;
    }
}

export default { login };
