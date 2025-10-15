// src/routes/authorization/resource_role.routes.ts
import { Application } from 'express';
import { ResourceRoleController } from '../../controllers/authorization/resourceRol.controller';
import { authMiddleware } from '../../middleware/auth';

export class ResourceRoleRoutes {
  private readonly basePath = '/api/authorization/resource-roles';
  private readonly resourceRoleController = new ResourceRoleController();

  public routes(app: Application): void {
    // ----- Rutas protegidas -----
    app
      .route(this.basePath)
      .get(
        authMiddleware,
        this.resourceRoleController.getAllResourceRoles.bind(this.resourceRoleController)
      )
      .post(
        authMiddleware,
        this.resourceRoleController.createResourceRole.bind(this.resourceRoleController)
      );

    app
      .route(`${this.basePath}/:id`)
      .get(
        authMiddleware,
        this.resourceRoleController.getResourceRoleById.bind(this.resourceRoleController)
      )
      .put(
        authMiddleware,
        this.resourceRoleController.updateResourceRole.bind(this.resourceRoleController)
      )
      .delete(
        authMiddleware,
        this.resourceRoleController.deleteResourceRole.bind(this.resourceRoleController)
      );

    app
      .route(`${this.basePath}/:id/deactivate`)
      .patch(
        authMiddleware,
        this.resourceRoleController.deleteResourceRoleAdv.bind(this.resourceRoleController)
      );

    // ----- Rutas públicas (sin protección) -----
    app
      .route(`${this.basePath}/public`)
      .get(this.resourceRoleController.getAllResourceRoles.bind(this.resourceRoleController))
      .post(this.resourceRoleController.createResourceRole.bind(this.resourceRoleController));

    app
      .route(`${this.basePath}/public/:id`)
      .get(this.resourceRoleController.getResourceRoleById.bind(this.resourceRoleController))
      .put(this.resourceRoleController.updateResourceRole.bind(this.resourceRoleController))
      .delete(this.resourceRoleController.deleteResourceRole.bind(this.resourceRoleController));

    app
      .route(`${this.basePath}/public/:id/deactivate`)
      .patch(this.resourceRoleController.deleteResourceRoleAdv.bind(this.resourceRoleController));
  }
}
