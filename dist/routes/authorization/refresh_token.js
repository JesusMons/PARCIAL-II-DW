"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefreshTokenRoutes = void 0;
const refresh_token_controller_1 = require("../../controllers/authorization/refresh_token.controller");
const auth_1 = require("../../middleware/auth");
class RefreshTokenRoutes {
    constructor() {
        this.basePath = '/api/authorization/refresh-tokens';
        this.refreshTokenController = new refresh_token_controller_1.RefreshTokenController();
    }
    routes(app) {
        // ----- Rutas protegidas -----
        app
            .route(this.basePath)
            .get(auth_1.authMiddleware, this.refreshTokenController.getAllRefreshToken.bind(this.refreshTokenController));
        // ----- Rutas públicas (sin protección) -----
        app
            .route(`${this.basePath}/public`)
            .get(this.refreshTokenController.getAllRefreshToken.bind(this.refreshTokenController));
    }
}
exports.RefreshTokenRoutes = RefreshTokenRoutes;
