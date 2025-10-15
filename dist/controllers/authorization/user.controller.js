"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const User_1 = require("../../models/authorization/User");
class UserController {
    // Obtener todos los usuarios
    getAllUsers(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield User_1.User.findAll();
                res.status(200).json({ users });
            }
            catch (error) {
                res.status(500).json({ error: 'Error al obtener los usuarios' });
            }
        });
    }
    // Obtener un usuario por ID
    getUserById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                const user = yield User_1.User.findOne({ where: { id, is_active: 'ACTIVE' } });
                if (user) {
                    res.status(200).json(user);
                }
                else {
                    res.status(404).json({ error: 'Usuario no encontrado o inactivo' });
                }
            }
            catch (error) {
                res.status(500).json({ error: 'Error al obtener el usuario' });
            }
        });
    }
    // Crear un nuevo usuario
    createUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { username, email, password, is_active, avatar } = req.body;
            try {
                const newUser = yield User_1.User.create({ username, email, password, is_active, avatar });
                res.status(201).json(newUser);
            }
            catch (error) {
                res.status(400).json({ error: error.message });
            }
        });
    }
    // Actualizar un usuario
    updateUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            const { username, email, password, is_active, avatar } = req.body;
            try {
                const user = yield User_1.User.findOne({ where: { id, is_active: 'ACTIVE' } });
                if (user) {
                    yield user.update({ username, email, password, is_active, avatar });
                    res.status(200).json(user);
                }
                else {
                    res.status(404).json({ error: 'Usuario no encontrado o inactivo' });
                }
            }
            catch (error) {
                res.status(400).json({ error: error.message });
            }
        });
    }
    // Eliminar un usuario físicamente
    deleteUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            try {
                const user = yield User_1.User.findByPk(id);
                if (user) {
                    yield user.destroy();
                    res.status(200).json({ message: 'Usuario eliminado correctamente' });
                }
                else {
                    res.status(404).json({ error: 'Usuario no encontrado' });
                }
            }
            catch (error) {
                res.status(500).json({ error: 'Error al eliminar el usuario' });
            }
        });
    }
    // Eliminar un usuario lógicamente
    deleteUserAdv(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            try {
                const user = yield User_1.User.findOne({ where: { id, is_active: 'ACTIVE' } });
                if (user) {
                    yield user.update({ is_active: 'INACTIVE' });
                    res.status(200).json({ message: 'Usuario marcado como inactivo' });
                }
                else {
                    res.status(404).json({ error: 'Usuario no encontrado' });
                }
            }
            catch (error) {
                res.status(500).json({ error: 'Error al marcar el usuario como inactivo' });
            }
        });
    }
}
exports.UserController = UserController;
