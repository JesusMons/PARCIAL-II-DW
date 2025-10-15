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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAuthorization = exports.authMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const path_to_regexp_1 = require("path-to-regexp");
const User_1 = require("../models/authorization/User");
const Rol_1 = require("../models/authorization/Rol");
const ResourceRol_1 = require("../models/authorization/ResourceRol");
const Resource_1 = require("../models/authorization/Resource");
const RolUser_1 = require("../models/authorization/RolUser");
const normalizePath = (value) => {
    if (!value) {
        return '/';
    }
    const cleaned = value.split('?')[0].replace(/\/+$/, '');
    if (!cleaned) {
        return '/';
    }
    return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
};
const authMiddleware = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const token = (_a = req.header('Authorization')) === null || _a === void 0 ? void 0 : _a.replace('Bearer ', '');
    if (!token) {
        res.status(401).json({ error: 'Acceso denegado: no se proporcionó el token.' });
        return;
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || 'secret');
        const userId = typeof decoded.id === 'string' ? parseInt(decoded.id, 10) : decoded.id;
        if (!userId || Number.isNaN(userId)) {
            res.status(401).json({ error: 'Token inválido.' });
            return;
        }
        const user = yield User_1.User.findOne({
            where: { id: userId, is_active: 'ACTIVE' },
        });
        if (!user) {
            res.status(401).json({ error: 'Usuario no encontrado o inactivo.' });
            return;
        }
        const currentPath = normalizePath(`${req.baseUrl}${req.path}`);
        const currentMethod = req.method.toUpperCase();
        const isAuthorized = yield (0, exports.validateAuthorization)(user.id, currentPath, currentMethod);
        if (!isAuthorized) {
            res.status(403).json({ error: 'No está autorizado para ejecutar esta petición.' });
            return;
        }
        req.currentUser = user;
        next();
    }
    catch (error) {
        if (error.name === 'TokenExpiredError') {
            res.status(401).json({ error: 'El token ha expirado.' });
        }
        else if (error.name === 'JsonWebTokenError') {
            res.status(401).json({ error: 'Token inválido.' });
        }
        else {
            res.status(500).json({ error: 'Error interno del servidor.', details: error.message });
        }
    }
});
exports.authMiddleware = authMiddleware;
const validateAuthorization = (userId, resourcePath, resourceMethod) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const normalizedPath = normalizePath(resourcePath);
        const normalizedMethod = resourceMethod.toUpperCase();
        const resources = yield Resource_1.Resource.findAll({
            where: { method: normalizedMethod, is_active: 'ACTIVE' },
        });
        const targetResource = resources.find((resource) => {
            const matcher = (0, path_to_regexp_1.match)(normalizePath(resource.path), { decode: decodeURIComponent, end: true });
            return matcher(normalizedPath) !== false;
        });
        if (!targetResource) {
            return false;
        }
        const resourceRole = yield ResourceRol_1.ResourceRole.findOne({
            where: { resource_id: targetResource.id, is_active: 'ACTIVE' },
            include: [
                {
                    model: Rol_1.Role,
                    required: true,
                    where: { is_active: 'ACTIVE' },
                    include: [
                        {
                            model: RolUser_1.RoleUser,
                            required: true,
                            where: { user_id: userId, is_active: 'ACTIVE' },
                        },
                    ],
                },
            ],
        });
        return Boolean(resourceRole);
    }
    catch (error) {
        console.error('Error al validar la autorización:', error);
        return false;
    }
});
exports.validateAuthorization = validateAuthorization;
