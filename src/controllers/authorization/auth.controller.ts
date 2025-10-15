import { Request, Response } from 'express';
import { User } from '../../models/authorization/User';
import { RefreshToken } from '../../models/authorization/ResfreshToken';

export class AuthController {
  public async register(req: Request, res: Response): Promise<void> {
    try {
      const { username, email, password, is_active, avatar } = req.body;
      const user: User = await User.create({ username, email, password, is_active, avatar });

      const accessToken = user.generateToken();
      const { token: refreshTokenValue, expiresAt } = user.generateRefreshToken();

      await RefreshToken.create({
        user_id: user.id,
        token: refreshTokenValue,
        device_info: req.headers['user-agent'] || 'unknown',
        is_valid: 'ACTIVE',
        expires_at: expiresAt
      });

      res.status(201).json({
        user,
        accessToken,
        refreshToken: refreshTokenValue,
        refreshTokenExpiresAt: expiresAt
      });
    } catch (error) {
      res.status(500).json({ error: 'Error al registrar el usuario' });
    }
  }

  public async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      const user: User | null = await User.findOne(
        { 
          where: { 
            email,
            is_active: 'ACTIVE' 
          } 
      });
      if (!user || !(await user.checkPassword(password))) {
        res.status(401).json({ error: 'Credenciales inválidas' });
        return;
      }

      const accessToken = user.generateToken();
      const { token: refreshTokenValue, expiresAt } = user.generateRefreshToken();

      await RefreshToken.create({
        user_id: user.id,
        token: refreshTokenValue,
        device_info: req.headers['user-agent'] || 'unknown',
        is_valid: 'ACTIVE',
        expires_at: expiresAt
      });

      res.status(200).json({
        user,
        accessToken,
        refreshToken: refreshTokenValue,
        refreshTokenExpiresAt: expiresAt
      });
    } catch (error) {
      res.status(500).json({ error: 'Error al iniciar sesión' });
    }
  }

}
