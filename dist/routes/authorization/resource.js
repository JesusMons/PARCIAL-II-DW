"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResourceRoutes = void 0;
const resource_controller_1 = require("../../controllers/authorization/resource.controller");
const auth_1 = require("../../middleware/auth");
class ResourceRoutes {
    constructor() {
        this.basePath = '/api/authorization/resources';
        this.resourceController = new resource_controller_1.ResourceController();
    }
    routes(app) {
        // ----- Rutas protegidas -----
        app
            .route(this.basePath)
            .get(auth_1.authMiddleware, this.resourceController.getAllResources.bind(this.resourceController))
            .post(auth_1.authMiddleware, this.resourceController.createResource.bind(this.resourceController));
        app
            .route(`${this.basePath}/:id`)
            .get(auth_1.authMiddleware, this.resourceController.getResourceById.bind(this.resourceController))
            .put(auth_1.authMiddleware, this.resourceController.updateResource.bind(this.resourceController))
            .delete(auth_1.authMiddleware, this.resourceController.deleteResource.bind(this.resourceController));
        app
            .route(`${this.basePath}/:id/deactivate`)
            .patch(auth_1.authMiddleware, this.resourceController.deleteResourceAdv.bind(this.resourceController));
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
exports.ResourceRoutes = ResourceRoutes;
