// src/routes/jm/jm_news.routes.ts
import { Application } from 'express';
import { JmNewsController } from '../controllers/Jm_News.controller';
import { authMiddleware } from '../middleware/auth';

export class JmNewsRoutes {
  private readonly basePath = '/api/jmnews';
  private readonly jmNewsController = new JmNewsController();

  public routes(app: Application): void {
    // ----- Rutas protegidas -----
    app
      .route(this.basePath)
      .get(authMiddleware, this.jmNewsController.getAllNews.bind(this.jmNewsController))
      .post(authMiddleware, this.jmNewsController.createNews.bind(this.jmNewsController));

    app
      .route(`${this.basePath}/:id`)
      .get(authMiddleware, this.jmNewsController.getNewsById.bind(this.jmNewsController))
      .put(authMiddleware, this.jmNewsController.updateNews.bind(this.jmNewsController))
      .delete(authMiddleware, this.jmNewsController.deleteNews.bind(this.jmNewsController));

    app
      .route(`${this.basePath}/:id/deactivate`)
      .patch(authMiddleware, this.jmNewsController.deleteNewsAdv.bind(this.jmNewsController));

    // Listado por autor (protegido)
    app
      .route(`${this.basePath}/by-author/:authorId`)
      .get(authMiddleware, this.jmNewsController.getNewsByAuthor.bind(this.jmNewsController));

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
