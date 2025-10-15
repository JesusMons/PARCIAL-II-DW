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
exports.JmAuthorController = void 0;
const Jm_Author_1 = require("../models/Jm_Author");
class JmAuthorController {
    // Obtener todos los autores
    getAllAuthors(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const authors = yield Jm_Author_1.Jm_Author.findAll();
                res.status(200).json({ authors });
            }
            catch (error) {
                res.status(500).json({ error: "Error fetching authors" });
            }
        });
    }
    // Obtener autor por ID
    getAuthorById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id: pk } = req.params;
                const author = yield Jm_Author_1.Jm_Author.findByPk(pk);
                if (author) {
                    res.status(200).json({ author });
                }
                else {
                    res.status(404).json({ error: "Author not found" });
                }
            }
            catch (error) {
                res.status(500).json({ error: "Error fetching author" });
            }
        });
    }
    // Crear autor
    createAuthor(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { name } = req.body;
                const newAuthor = yield Jm_Author_1.Jm_Author.create({ name });
                res.status(201).json(newAuthor);
            }
            catch (error) {
                res.status(400).json({ error: error.message });
            }
        });
    }
    // Actualizar autor
    updateAuthor(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id: pk } = req.params;
                const { name } = req.body;
                const author = yield Jm_Author_1.Jm_Author.findByPk(pk);
                if (!author)
                    return res.status(404).json({ error: "Author not found" });
                yield author.update({ name });
                res.status(200).json(author);
            }
            catch (error) {
                res.status(400).json({ error: error.message });
            }
        });
    }
    // Borrado físico
    deleteAuthor(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                const author = yield Jm_Author_1.Jm_Author.findByPk(id);
                if (!author)
                    return res.status(404).json({ error: "Author not found" });
                yield author.destroy();
                res.status(200).json({ message: "Author deleted successfully" });
            }
            catch (error) {
                res.status(500).json({ error: "Error deleting author" });
            }
        });
    }
    deleteAuthorAdv(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id: pk } = req.params;
                const author = yield Jm_Author_1.Jm_Author.findOne({ where: { id: pk, status: 'ACTIVE' } });
                if (!author)
                    return res.status(404).json({ error: "Author not found or inactive" });
                yield author.update({ status: 'INACTIVE' });
                res.status(200).json({ message: "Author marked as inactive" });
            }
            catch (error) {
                res.status(500).json({ error: "Error marking author as inactive" });
            }
        });
    }
}
exports.JmAuthorController = JmAuthorController;
