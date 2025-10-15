"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
const user_controller_1 = require("../../controllers/authorization/user.controller");
const auth_1 = require("../../middleware/auth");
class UserRoutes {
    constructor() {
        this.basePath = '/api/authorization/users';
        this.userController = new user_controller_1.UserController();
    }
    routes(app) {
        app
            .route(this.basePath)
            .get(auth_1.authMiddleware, this.userController.getAllUsers.bind(this.userController))
            .post(auth_1.authMiddleware, this.userController.createUser.bind(this.userController));
        app
            .route(`${this.basePath}/:id`)
            .get(auth_1.authMiddleware, this.userController.getUserById.bind(this.userController))
            .put(auth_1.authMiddleware, this.userController.updateUser.bind(this.userController))
            .delete(auth_1.authMiddleware, this.userController.deleteUser.bind(this.userController));
        app
            .route(`${this.basePath}/:id/deactivate`)
            .patch(auth_1.authMiddleware, this.userController.deleteUserAdv.bind(this.userController));
        // Rutas sin proteccion 
        app
            .route(`${this.basePath}/public`)
            .get(this.userController.getAllUsers.bind(this.userController))
            .post(this.userController.createUser.bind(this.userController));
        app
            .route(`${this.basePath}/public/:id`)
            .get(this.userController.getUserById.bind(this.userController))
            .put(this.userController.updateUser.bind(this.userController))
            .delete(this.userController.deleteUser.bind(this.userController));
        app
            .route(`${this.basePath}/public/:id/deactivate`)
            .patch(this.userController.deleteUserAdv.bind(this.userController));
    }
}
exports.UserRoutes = UserRoutes;
