import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { match } from 'path-to-regexp';
import { User } from '../models/authorization/User';
import { Role } from '../models/authorization/Rol';
import { ResourceRole } from '../models/authorization/ResourceRol';
import { Resource } from '../models/authorization/Resource';
import { RoleUser } from '../models/authorization/RolUser';

declare global {
  namespace Express {
    interface Request {
      currentUser?: User;
    }
  }
}

interface TokenPayload extends jwt.JwtPayload {
  id: number | string;
}

const normalizePath = (value: string): string => {
  if (!value) {
    return '/';
  }
  const cleaned = value.split('?')[0].replace(/\/+$/, '');
  if (!cleaned) {
    return '/';
  }
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
};

export const authMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    res.status(401).json({ error: 'Acceso denegado: no se proporcionó el token.' });
    return;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as TokenPayload;
    const userId = typeof decoded.id === 'string' ? parseInt(decoded.id, 10) : decoded.id;

    if (!userId || Number.isNaN(userId)) {
      res.status(401).json({ error: 'Token inválido.' });
      return;
    }

    const user = await User.findOne({
      where: { id: userId, is_active: 'ACTIVE' },
    });

    if (!user) {
      res.status(401).json({ error: 'Usuario no encontrado o inactivo.' });
      return;
    }

    const currentPath = normalizePath(`${req.baseUrl}${req.path}`);
    const currentMethod = req.method.toUpperCase();

    const isAuthorized = await validateAuthorization(user.id, currentPath, currentMethod);

    if (!isAuthorized) {
      res.status(403).json({ error: 'No está autorizado para ejecutar esta petición.' });
      return;
    }

    req.currentUser = user;
    next();
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      res.status(401).json({ error: 'El token ha expirado.' });
    } else if (error.name === 'JsonWebTokenError') {
      res.status(401).json({ error: 'Token inválido.' });
    } else {
      res.status(500).json({ error: 'Error interno del servidor.', details: error.message });
    }
  }
};

export const validateAuthorization = async (userId: number, resourcePath: string, resourceMethod: string): Promise<boolean> => {
  try {
    const normalizedPath = normalizePath(resourcePath);
    const normalizedMethod = resourceMethod.toUpperCase();

    const resources = await Resource.findAll({
      where: { method: normalizedMethod, is_active: 'ACTIVE' },
    });

    const targetResource = resources.find((resource) => {
      const matcher = match(normalizePath(resource.path), { decode: decodeURIComponent, end: true });
      return matcher(normalizedPath) !== false;
    });

    if (!targetResource) {
      return false;
    }

    const resourceRole = await ResourceRole.findOne({
      where: { resource_id: targetResource.id, is_active: 'ACTIVE' },
      include: [
        {
          model: Role,
          required: true,
          where: { is_active: 'ACTIVE' },
          include: [
            {
              model: RoleUser,
              required: true,
              where: { user_id: userId, is_active: 'ACTIVE' },
            },
          ],
        },
      ],
    });

    return Boolean(resourceRole);
  } catch (error) {
    console.error('Error al validar la autorización:', error);
    return false;
  }
};
