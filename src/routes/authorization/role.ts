// src/routes/authorization/role.routes.ts
import { Application } from 'express';
import { RoleController } from '../../controllers/authorization/rol.controller';
import { authMiddleware } from '../../middleware/auth';

export class RoleRoutes {
  private readonly basePath = '/api/authorization/roles';
  private readonly roleController = new RoleController();

  public routes(app: Application): void {
    // ----- Rutas protegidas -----
    app
      .route(this.basePath)
      .get(authMiddleware, this.roleController.getAllRoles.bind(this.roleController))
      .post(authMiddleware, this.roleController.createRole.bind(this.roleController));

    app
      .route(`${this.basePath}/:id`)
      .get(authMiddleware, this.roleController.getRoleById.bind(this.roleController))
      .put(authMiddleware, this.roleController.updateRole.bind(this.roleController))
      .delete(authMiddleware, this.roleController.deleteRole.bind(this.roleController));

    app
      .route(`${this.basePath}/:id/deactivate`)
      .patch(authMiddleware, this.roleController.deleteRoleAdv.bind(this.roleController));

    // ----- Rutas públicas (sin protección) -----
    app
      .route(`${this.basePath}/public`)
      .get(this.roleController.getAllRoles.bind(this.roleController))
      .post(this.roleController.createRole.bind(this.roleController));

    app
      .route(`${this.basePath}/public/:id`)
      .get(this.roleController.getRoleById.bind(this.roleController))
      .put(this.roleController.updateRole.bind(this.roleController))
      .delete(this.roleController.deleteRole.bind(this.roleController));

    app
      .route(`${this.basePath}/public/:id/deactivate`)
      .patch(this.roleController.deleteRoleAdv.bind(this.roleController));
  }
}
