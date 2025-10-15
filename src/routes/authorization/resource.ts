// src/routes/authorization/resource.routes.ts
import { Application } from 'express';
import { ResourceController } from '../../controllers/authorization/resource.controller';
import { authMiddleware } from '../../middleware/auth';

export class ResourceRoutes {
  private readonly basePath = '/api/authorization/resources';
  private readonly resourceController = new ResourceController();

  public routes(app: Application): void {
    // ----- Rutas protegidas -----
    app
      .route(this.basePath)
      .get(authMiddleware, this.resourceController.getAllResources.bind(this.resourceController))
      .post(authMiddleware, this.resourceController.createResource.bind(this.resourceController));

    app
      .route(`${this.basePath}/:id`)
      .get(authMiddleware, this.resourceController.getResourceById.bind(this.resourceController))
      .put(authMiddleware, this.resourceController.updateResource.bind(this.resourceController))
      .delete(authMiddleware, this.resourceController.deleteResource.bind(this.resourceController));

    app
      .route(`${this.basePath}/:id/deactivate`)
      .patch(authMiddleware, this.resourceController.deleteResourceAdv.bind(this.resourceController));

    // ----- Rutas públicas (sin protección) -----
    app
      .route(`${this.basePath}/public`)
      .get(this.resourceController.getAllResources.bind(this.resourceController))
      .post(this.resourceController.createResource.bind(this.resourceController));

    app
      .route(`${this.basePath}/public/:id`)
      .get(this.resourceController.getResourceById.bind(this.resourceController))
      .put(this.resourceController.updateResource.bind(this.resourceController))
      .delete(this.resourceController.deleteResource.bind(this.resourceController));

    app
      .route(`${this.basePath}/public/:id/deactivate`)
      .patch(this.resourceController.deleteResourceAdv.bind(this.resourceController));
  }
}
