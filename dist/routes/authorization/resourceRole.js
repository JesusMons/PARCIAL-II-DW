"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResourceRoleRoutes = void 0;
const resourceRol_controller_1 = require("../../controllers/authorization/resourceRol.controller");
const auth_1 = require("../../middleware/auth");
class ResourceRoleRoutes {
    constructor() {
        this.basePath = '/api/authorization/resource-roles';
        this.resourceRoleController = new resourceRol_controller_1.ResourceRoleController();
    }
    routes(app) {
        // ----- Rutas protegidas -----
        app
            .route(this.basePath)
            .get(auth_1.authMiddleware, this.resourceRoleController.getAllResourceRoles.bind(this.resourceRoleController))
            .post(auth_1.authMiddleware, this.resourceRoleController.createResourceRole.bind(this.resourceRoleController));
        app
            .route(`${this.basePath}/:id`)
            .get(auth_1.authMiddleware, this.resourceRoleController.getResourceRoleById.bind(this.resourceRoleController))
            .put(auth_1.authMiddleware, this.resourceRoleController.updateResourceRole.bind(this.resourceRoleController))
            .delete(auth_1.authMiddleware, this.resourceRoleController.deleteResourceRole.bind(this.resourceRoleController));
        app
            .route(`${this.basePath}/:id/deactivate`)
            .patch(auth_1.authMiddleware, this.resourceRoleController.deleteResourceRoleAdv.bind(this.resourceRoleController));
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
exports.ResourceRoleRoutes = ResourceRoleRoutes;
