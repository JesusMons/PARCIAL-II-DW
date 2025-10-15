// src/routes/jm/jm_author.routes.ts
import { Application } from 'express';
import { JmAuthorController } from '../controllers/Jm_Autor.controller';
import { authMiddleware } from '../middleware/auth';

export class JmAuthorRoutes {
  private readonly basePath = '/api/jmauthors';
  private readonly jmAuthorController = new JmAuthorController();

  public routes(app: Application): void {
    // ----- Rutas protegidas -----
    app
      .route(this.basePath)
      .get(authMiddleware, this.jmAuthorController.getAllAuthors.bind(this.jmAuthorController))
      .post(authMiddleware, this.jmAuthorController.createAuthor.bind(this.jmAuthorController));

    app
      .route(`${this.basePath}/:id`)
      .get(authMiddleware, this.jmAuthorController.getAuthorById.bind(this.jmAuthorController))
      .put(authMiddleware, this.jmAuthorController.updateAuthor.bind(this.jmAuthorController))
      .delete(authMiddleware, this.jmAuthorController.deleteAuthor.bind(this.jmAuthorController));

    app
      .route(`${this.basePath}/:id/deactivate`)
      .patch(authMiddleware, this.jmAuthorController.deleteAuthorAdv.bind(this.jmAuthorController));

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
