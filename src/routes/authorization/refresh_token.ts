// src/routes/authorization/refresh_token.routes.ts
import { Application } from 'express';
import { RefreshTokenController } from '../../controllers/authorization/refresh_token.controller';
import { authMiddleware } from '../../middleware/auth';

export class RefreshTokenRoutes {
  private readonly basePath = '/api/authorization/refresh-tokens';
  private readonly refreshTokenController = new RefreshTokenController();

  public routes(app: Application): void {
    // ----- Rutas protegidas -----
    app
      .route(this.basePath)
      .get(
        authMiddleware,
        this.refreshTokenController.getAllRefreshToken.bind(this.refreshTokenController)
      )
 
    // ----- Rutas públicas (sin protección) -----
    app
      .route(`${this.basePath}/public`)
      .get(this.refreshTokenController.getAllRefreshToken.bind(this.refreshTokenController))
 
  }
}
