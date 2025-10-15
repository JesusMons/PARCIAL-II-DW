import { Application } from 'express';
import { UserController } from '../../controllers/authorization/user.controller';
import { authMiddleware } from '../../middleware/auth';

export class UserRoutes {
  private readonly basePath = '/api/authorization/users';
  private readonly userController = new UserController();

  public routes(app: Application): void {
    app
      .route(this.basePath)
      .get(authMiddleware, this.userController.getAllUsers.bind(this.userController))
      .post(authMiddleware, this.userController.createUser.bind(this.userController));

    app
      .route(`${this.basePath}/:id`)
      .get(authMiddleware, this.userController.getUserById.bind(this.userController))
      .put(authMiddleware, this.userController.updateUser.bind(this.userController))
      .delete(authMiddleware, this.userController.deleteUser.bind(this.userController));

    app
      .route(`${this.basePath}/:id/deactivate`)
      .patch(authMiddleware, this.userController.deleteUserAdv.bind(this.userController));

      // Rutas sin proteccion 
      app
      .route(`${this.basePath}/public`)
      .get( this.userController.getAllUsers.bind(this.userController))
      .post( this.userController.createUser.bind(this.userController));

    app
      .route(`${this.basePath}/public/:id`)
      .get( this.userController.getUserById.bind(this.userController))
      .put( this.userController.updateUser.bind(this.userController))
      .delete( this.userController.deleteUser.bind(this.userController));

    app
      .route(`${this.basePath}/public/:id/deactivate`)
      .patch( this.userController.deleteUserAdv.bind(this.userController));
  }
}
