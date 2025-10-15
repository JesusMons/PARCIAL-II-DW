"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JmNewsRoutes = void 0;
const Jm_News_controller_1 = require("../controllers/Jm_News.controller");
const auth_1 = require("../middleware/auth");
class JmNewsRoutes {
    constructor() {
        this.basePath = '/api/jmnews';
        this.jmNewsController = new Jm_News_controller_1.JmNewsController();
    }
    routes(app) {
        // ----- Rutas protegidas -----
        app
            .route(this.basePath)
            .get(auth_1.authMiddleware, this.jmNewsController.getAllNews.bind(this.jmNewsController))
            .post(auth_1.authMiddleware, this.jmNewsController.createNews.bind(this.jmNewsController));
        app
            .route(`${this.basePath}/:id`)
            .get(auth_1.authMiddleware, this.jmNewsController.getNewsById.bind(this.jmNewsController))
            .put(auth_1.authMiddleware, this.jmNewsController.updateNews.bind(this.jmNewsController))
            .delete(auth_1.authMiddleware, this.jmNewsController.deleteNews.bind(this.jmNewsController));
        app
            .route(`${this.basePath}/:id/deactivate`)
            .patch(auth_1.authMiddleware, this.jmNewsController.deleteNewsAdv.bind(this.jmNewsController));
        // Listado por autor (protegido)
        app
            .route(`${this.basePath}/by-author/:authorId`)
            .get(auth_1.authMiddleware, this.jmNewsController.getNewsByAuthor.bind(this.jmNewsController));
        // ----- Rutas públicas -----
        app
            .route(`${this.basePath}/public`)
            .get(this.jmNewsController.getAllNews.bind(this.jmNewsController))
            .post(this.jmNewsController.createNews.bind(this.jmNewsController));
        app
            .route(`${this.basePath}/public/:id`)
            .get(this.jmNewsController.getNewsById.bind(this.jmNewsController))
            .put(this.jmNewsController.updateNews.bind(this.jmNewsController))
            .delete(this.jmNewsController.deleteNews.bind(this.jmNewsController));
        app
            .route(`${this.basePath}/public/:id/deactivate`)
            .patch(this.jmNewsController.deleteNewsAdv.bind(this.jmNewsController));
        // Listado por autor (público)
        app
            .route(`${this.basePath}/public/by-author/:authorId`)
            .get(this.jmNewsController.getNewsByAuthor.bind(this.jmNewsController));
    }
}
exports.JmNewsRoutes = JmNewsRoutes;
