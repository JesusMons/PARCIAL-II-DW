"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleRoutes = void 0;
const rol_controller_1 = require("../../controllers/authorization/rol.controller");
const auth_1 = require("../../middleware/auth");
class RoleRoutes {
    constructor() {
        this.basePath = '/api/authorization/roles';
        this.roleController = new rol_controller_1.RoleController();
    }
    routes(app) {
        // ----- Rutas protegidas -----
        app
            .route(this.basePath)
            .get(auth_1.authMiddleware, this.roleController.getAllRoles.bind(this.roleController))
            .post(auth_1.authMiddleware, this.roleController.createRole.bind(this.roleController));
        app
            .route(`${this.basePath}/:id`)
            .get(auth_1.authMiddleware, this.roleController.getRoleById.bind(this.roleController))
            .put(auth_1.authMiddleware, this.roleController.updateRole.bind(this.roleController))
            .delete(auth_1.authMiddleware, this.roleController.deleteRole.bind(this.roleController));
        app
            .route(`${this.basePath}/:id/deactivate`)
            .patch(auth_1.authMiddleware, this.roleController.deleteRoleAdv.bind(this.roleController));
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
exports.RoleRoutes = RoleRoutes;
