import { Application } from 'express';
import { AuthController } from '../../controllers/authorization/auth.controller';

export class AuthRoutes {
  private readonly basePath = '/api/authorization/auth';
  private readonly authController = new AuthController();

  public routes(app: Application): void {
    app
      .route(`${this.basePath}/register`)
      .post(this.authController.register.bind(this.authController));

    app
      .route(`${this.basePath}/login`)
      .post(this.authController.login.bind(this.authController));
  }
}
