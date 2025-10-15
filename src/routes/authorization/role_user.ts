// src/routes/authorization/role_user.routes.ts
import { Application } from 'express';
import { RoleUserController } from '../../controllers/authorization/rol_user.controller';
import { authMiddleware } from '../../middleware/auth';

export class RoleUserRoutes {
  private readonly basePath = '/api/authorization/role-users';
  private readonly roleUserController = new RoleUserController();

  public routes(app: Application): void {
    // ----- Rutas protegidas -----
    app
      .route(this.basePath)
      .get(authMiddleware, this.roleUserController.getAllRoleUsers.bind(this.roleUserController))
      .post(authMiddleware, this.roleUserController.createRoleUser.bind(this.roleUserController));

    app
      .route(`${this.basePath}/:id`)
      .get(authMiddleware, this.roleUserController.getRoleUserById.bind(this.roleUserController))
      .put(authMiddleware, this.roleUserController.updateRoleUser.bind(this.roleUserController))
      .delete(authMiddleware, this.roleUserController.deleteRoleUser.bind(this.roleUserController));

    app
      .route(`${this.basePath}/:id/deactivate`)
      .patch(authMiddleware, this.roleUserController.deleteRoleUserAdv.bind(this.roleUserController));

    // ----- Rutas públicas (sin protección) -----
    app
      .route(`${this.basePath}/public`)
      .get(this.roleUserController.getAllRoleUsers.bind(this.roleUserController))
      .post(this.roleUserController.createRoleUser.bind(this.roleUserController));

    app
      .route(`${this.basePath}/public/:id`)
      .get(this.roleUserController.getRoleUserById.bind(this.roleUserController))
      .put(this.roleUserController.updateRoleUser.bind(this.roleUserController))
      .delete(this.roleUserController.deleteRoleUser.bind(this.roleUserController));

    app
      .route(`${this.basePath}/public/:id/deactivate`)
      .patch(this.roleUserController.deleteRoleUserAdv.bind(this.roleUserController));
  }
}
