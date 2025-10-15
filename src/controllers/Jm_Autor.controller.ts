// src/controllers/JmAuthorController.ts
import { Request, Response } from "express";
import { Jm_Author, JmAuthorI } from "../models/Jm_Author";

export class JmAuthorController {
  // Obtener todos los autores
  public async getAllAuthors(req: Request, res: Response) {
    try {
      const authors: JmAuthorI[] = await Jm_Author.findAll();
      res.status(200).json({ authors });
    } catch (error) {
      res.status(500).json({ error: "Error fetching authors" });
    }
  }

  // Obtener autor por ID
  public async getAuthorById(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const author = await Jm_Author.findByPk(pk);
      if (author) {
        res.status(200).json({ author });
      } else {
        res.status(404).json({ error: "Author not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching author" });
    }
  }

  // Crear autor
  public async createAuthor(req: Request, res: Response) {
    try {
      const { name } = req.body as JmAuthorI;
      const newAuthor = await Jm_Author.create({ name });
      res.status(201).json(newAuthor);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Actualizar autor
  public async updateAuthor(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const { name } = req.body as JmAuthorI;

      const author = await Jm_Author.findByPk(pk);
      if (!author) return res.status(404).json({ error: "Author not found" });

      await author.update({ name });
      res.status(200).json(author);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Borrado físico
  public async deleteAuthor(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const author = await Jm_Author.findByPk(id);
      if (!author) return res.status(404).json({ error: "Author not found" });

      await author.destroy();
      res.status(200).json({ message: "Author deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting author" });
    }
  }

   public async deleteAuthorAdv(req: Request, res: Response) {
     try {
       const { id: pk } = req.params;
       const author = await Jm_Author.findOne({ where: { id: pk, status: 'ACTIVE' } as any });
       if (!author) return res.status(404).json({ error: "Author not found or inactive" });
       await author.update({ status: 'INACTIVE' } as any);
       res.status(200).json({ message: "Author marked as inactive" });
     } catch (error) {
       res.status(500).json({ error: "Error marking author as inactive" });
     }
   }
}
