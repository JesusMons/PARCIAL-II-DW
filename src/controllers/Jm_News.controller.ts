import { Request, Response } from "express";
import { JmNews, JmNewsI } from "../models/Jm_News";
import { Jm_Author } from "../models/Jm_Author";

export class JmNewsController {
  // Obtener todas las noticias (incluye autor)
  public async getAllNews(req: Request, res: Response) {
    try {
      const news = await JmNews.findAll({
        include: [{ model: Jm_Author, attributes: ["id", "name"] }],
      });
      res.status(200).json({ news });
    } catch (error) {
      res.status(500).json({ error: "Error fetching news" });
    }
  }

  // Obtener noticia por ID
  public async getNewsById(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const item = await JmNews.findOne({
        where: { id: pk },
        include: [{ model: Jm_Author, attributes: ["id", "name"] }],
      });
      if (item) {
        res.status(200).json({ news: item });
      } else {
        res.status(404).json({ error: "News not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching news" });
    }
  }

  // Crear noticia (valida autor existente)
  public async createNews(req: Request, res: Response) {
    try {
      const { abstract, content_news, author_id } = req.body as JmNewsI;

      const author = await Jm_Author.findByPk(author_id);
      if (!author) {
        return res.status(400).json({ error: "author_id does not exist" });
      }

      const created = await JmNews.create({ abstract, content_news, author_id });
      res.status(201).json(created);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Actualizar noticia
  public async updateNews(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const { abstract, content_news, author_id } = req.body as Partial<JmNewsI>;

      const news = await JmNews.findByPk(pk);
      if (!news) return res.status(404).json({ error: "News not found" });

      // Si envían author_id, validar que exista
      if (author_id !== undefined) {
        const author = await Jm_Author.findByPk(author_id);
        if (!author) return res.status(400).json({ error: "author_id does not exist" });
      }

      await news.update({ abstract, content_news, author_id });
      res.status(200).json(news);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Borrado físico
  public async deleteNews(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const news = await JmNews.findByPk(id);
      if (!news) return res.status(404).json({ error: "News not found" });

      await news.destroy();
      res.status(200).json({ message: "News deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting news" });
    }
  }

  // Listar noticias por autor
  public async getNewsByAuthor(req: Request, res: Response) {
    try {
      const { authorId } = req.params;
      const items = await JmNews.findAll({
        where: { author_id: authorId },
        include: [{ model: Jm_Author, attributes: ["id", "name"] }],
      });
      res.status(200).json({ news: items });
    } catch (error) {
      res.status(500).json({ error: "Error fetching news by author" });
    }
  }

   public async deleteNewsAdv(req: Request, res: Response) {
     try {
       const { id: pk } = req.params;
       const item = await JmNews.findOne({ where: { id: pk, status: 'ACTIVE' } as any });
       if (!item) return res.status(404).json({ error: "News not found or inactive" });
       await item.update({ status: 'INACTIVE' } as any);
       res.status(200).json({ message: "News marked as inactive" });
     } catch (error) {
       res.status(500).json({ error: "Error marking news as inactive" });
     }
   }
}
