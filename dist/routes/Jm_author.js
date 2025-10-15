"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JmAuthorRoutes = void 0;
const Jm_Autor_controller_1 = require("../controllers/Jm_Autor.controller");
const auth_1 = require("../middleware/auth");
class JmAuthorRoutes {
    constructor() {
        this.basePath = '/api/jmauthors';
        this.jmAuthorController = new Jm_Autor_controller_1.JmAuthorController();
    }
    routes(app) {
        // ----- Rutas protegidas -----
        app
            .route(this.basePath)
            .get(auth_1.authMiddleware, this.jmAuthorController.getAllAuthors.bind(this.jmAuthorController))
            .post(auth_1.authMiddleware, this.jmAuthorController.createAuthor.bind(this.jmAuthorController));
        app
            .route(`${this.basePath}/:id`)
            .get(auth_1.authMiddleware, this.jmAuthorController.getAuthorById.bind(this.jmAuthorController))
            .put(auth_1.authMiddleware, this.jmAuthorController.updateAuthor.bind(this.jmAuthorController))
            .delete(auth_1.authMiddleware, this.jmAuthorController.deleteAuthor.bind(this.jmAuthorController));
        app
            .route(`${this.basePath}/:id/deactivate`)
            .patch(auth_1.authMiddleware, this.jmAuthorController.deleteAuthorAdv.bind(this.jmAuthorController));
        // ----- Rutas públicas -----
        app
            .route(`${this.basePath}/public`)
            .get(this.jmAuthorController.getAllAuthors.bind(this.jmAuthorController))
            .post(this.jmAuthorController.createAuthor.bind(this.jmAuthorController));
        app
            .route(`${this.basePath}/public/:id`)
            .get(this.jmAuthorController.getAuthorById.bind(this.jmAuthorController))
            .put(this.jmAuthorController.updateAuthor.bind(this.jmAuthorController))
            .delete(this.jmAuthorController.deleteAuthor.bind(this.jmAuthorController));
        app
            .route(`${this.basePath}/public/:id/deactivate`)
            .patch(this.jmAuthorController.deleteAuthorAdv.bind(this.jmAuthorController));
    }
}
exports.JmAuthorRoutes = JmAuthorRoutes;
