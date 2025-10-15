"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRoutes = void 0;
const auth_controller_1 = require("../../controllers/authorization/auth.controller");
class AuthRoutes {
    constructor() {
        this.basePath = '/api/authorization/auth';
        this.authController = new auth_controller_1.AuthController();
    }
    routes(app) {
        app
            .route(`${this.basePath}/register`)
            .post(this.authController.register.bind(this.authController));
        app
            .route(`${this.basePath}/login`)
            .post(this.authController.login.bind(this.authController));
    }
}
exports.AuthRoutes = AuthRoutes;
