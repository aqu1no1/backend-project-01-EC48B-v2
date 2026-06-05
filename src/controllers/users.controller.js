import findUsers from '../users/find-user.js';
import findOneUser from '../users/find-one-user.js';
import updateUser from '../users/update-user.js';
import deleteUser from '../users/delete-user.js';
import { logError, logInfo } from '../logger/logger.js';

export async function getAllUsers(req, res, next) {
    try {
        const users = await findUsers({});
        logInfo('users.controller', 'Listou usuários');
        res.json(users);
    } catch (err) {
        logError('users.controller', 'Erro ao listar usuários', err);
        next(err);
    }
}

export async function getUserById(req, res, next) {
    try {
        const user = await findOneUser(req.params.id);
        if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
        logInfo('users.controller', `Buscou usuário: ${req.params.id}`);
        res.json(user);
    } catch (err) {
        logError('users.controller', 'Erro ao buscar usuário', err);
        next(err);
    }
}

export async function getMyProfile(req, res, next) {
    try {
        const user = await findOneUser(req.user.sub);
        if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
        logInfo('users.controller', `Buscou perfil do usuário: ${req.user.email}`);
        res.json(user);
    } catch (err) {
        logError('users.controller', 'Erro ao buscar perfil', err);
        next(err);
    }
}

export async function updateUserProfile(req, res, next) {
    try {
        await updateUser(req.params.id, req.body);
        const user = await findOneUser(req.params.id);
        logInfo('users.controller', `Atualizou usuário: ${req.params.id}`);
        res.json(user);
    } catch (err) {
        logError('users.controller', 'Erro ao atualizar usuário', err);
        next(err);
    }
}

export async function removeUser(req, res, next) {
    try {
        await deleteUser(req.params.id);
        logInfo('users.controller', `Deletou usuário: ${req.params.id}`);
        res.json({ message: 'Usuário deletado com sucesso' });
    } catch (err) {
        logError('users.controller', 'Erro ao deletar usuário', err);
        next(err);
    }
}
