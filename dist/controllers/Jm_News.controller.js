"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JmNewsController = void 0;
const Jm_News_1 = require("../models/Jm_News");
const Jm_Author_1 = require("../models/Jm_Author");
class JmNewsController {
    // Obtener todas las noticias (incluye autor)
    getAllNews(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const news = yield Jm_News_1.JmNews.findAll({
                    include: [{ model: Jm_Author_1.Jm_Author, attributes: ["id", "name"] }],
                });
                res.status(200).json({ news });
            }
            catch (error) {
                res.status(500).json({ error: "Error fetching news" });
            }
        });
    }
    // Obtener noticia por ID
    getNewsById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id: pk } = req.params;
                const item = yield Jm_News_1.JmNews.findOne({
                    where: { id: pk },
                    include: [{ model: Jm_Author_1.Jm_Author, attributes: ["id", "name"] }],
                });
                if (item) {
                    res.status(200).json({ news: item });
                }
                else {
                    res.status(404).json({ error: "News not found" });
                }
            }
            catch (error) {
                res.status(500).json({ error: "Error fetching news" });
            }
        });
    }
    // Crear noticia (valida autor existente)
    createNews(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { abstract, content_news, author_id } = req.body;
                const author = yield Jm_Author_1.Jm_Author.findByPk(author_id);
                if (!author) {
                    return res.status(400).json({ error: "author_id does not exist" });
                }
                const created = yield Jm_News_1.JmNews.create({ abstract, content_news, author_id });
                res.status(201).json(created);
            }
            catch (error) {
                res.status(400).json({ error: error.message });
            }
        });
    }
    // Actualizar noticia
    updateNews(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id: pk } = req.params;
                const { abstract, content_news, author_id } = req.body;
                const news = yield Jm_News_1.JmNews.findByPk(pk);
                if (!news)
                    return res.status(404).json({ error: "News not found" });
                // Si envían author_id, validar que exista
                if (author_id !== undefined) {
                    const author = yield Jm_Author_1.Jm_Author.findByPk(author_id);
                    if (!author)
                        return res.status(400).json({ error: "author_id does not exist" });
                }
                yield news.update({ abstract, content_news, author_id });
                res.status(200).json(news);
            }
            catch (error) {
                res.status(400).json({ error: error.message });
            }
        });
    }
    // Borrado físico
    deleteNews(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                const news = yield Jm_News_1.JmNews.findByPk(id);
                if (!news)
                    return res.status(404).json({ error: "News not found" });
                yield news.destroy();
                res.status(200).json({ message: "News deleted successfully" });
            }
            catch (error) {
                res.status(500).json({ error: "Error deleting news" });
            }
        });
    }
    // Listar noticias por autor
    getNewsByAuthor(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { authorId } = req.params;
                const items = yield Jm_News_1.JmNews.findAll({
                    where: { author_id: authorId },
                    include: [{ model: Jm_Author_1.Jm_Author, attributes: ["id", "name"] }],
                });
                res.status(200).json({ news: items });
            }
            catch (error) {
                res.status(500).json({ error: "Error fetching news by author" });
            }
        });
    }
    deleteNewsAdv(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id: pk } = req.params;
                const item = yield Jm_News_1.JmNews.findOne({ where: { id: pk, status: 'ACTIVE' } });
                if (!item)
                    return res.status(404).json({ error: "News not found or inactive" });
                yield item.update({ status: 'INACTIVE' });
                res.status(200).json({ message: "News marked as inactive" });
            }
            catch (error) {
                res.status(500).json({ error: "Error marking news as inactive" });
            }
        });
    }
}
exports.JmNewsController = JmNewsController;
