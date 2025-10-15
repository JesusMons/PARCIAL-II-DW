"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleUserRoutes = void 0;
const rol_user_controller_1 = require("../../controllers/authorization/rol_user.controller");
const auth_1 = require("../../middleware/auth");
class RoleUserRoutes {
    constructor() {
        this.basePath = '/api/authorization/role-users';
        this.roleUserController = new rol_user_controller_1.RoleUserController();
    }
    routes(app) {
        // ----- Rutas protegidas -----
        app
            .route(this.basePath)
            .get(auth_1.authMiddleware, this.roleUserController.getAllRoleUsers.bind(this.roleUserController))
            .post(auth_1.authMiddleware, this.roleUserController.createRoleUser.bind(this.roleUserController));
        app
            .route(`${this.basePath}/:id`)
            .get(auth_1.authMiddleware, this.roleUserController.getRoleUserById.bind(this.roleUserController))
            .put(auth_1.authMiddleware, this.roleUserController.updateRoleUser.bind(this.roleUserController))
            .delete(auth_1.authMiddleware, this.roleUserController.deleteRoleUser.bind(this.roleUserController));
        app
            .route(`${this.basePath}/:id/deactivate`)
            .patch(auth_1.authMiddleware, this.roleUserController.deleteRoleUserAdv.bind(this.roleUserController));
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
exports.RoleUserRoutes = RoleUserRoutes;
