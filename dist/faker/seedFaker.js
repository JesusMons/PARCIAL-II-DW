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
exports.runSeed = runSeed;
const faker_1 = require("@faker-js/faker");
const db_1 = require("../database/db");
const Jm_Author_1 = require("../models/Jm_Author");
const Jm_News_1 = require("../models/Jm_News");
const STATUS_VALUES = ["ACTIVE", "INACTIVE"];
function seedAuthors() {
    return __awaiter(this, void 0, void 0, function* () {
        const authorsPayload = Array.from({ length: 50 }, () => ({
            name: faker_1.faker.person.fullName(),
            status: faker_1.faker.helpers.arrayElement(STATUS_VALUES),
        }));
        return Jm_Author_1.Jm_Author.bulkCreate(authorsPayload);
    });
}
function seedNews(authorIds) {
    return __awaiter(this, void 0, void 0, function* () {
        const newsPayload = Array.from({ length: 50 }, () => ({
            abstract: faker_1.faker.lorem.sentence({ min: 8, max: 16 }),
            content_news: faker_1.faker.lorem.paragraphs({ min: 2, max: 4 }),
            author_id: faker_1.faker.helpers.arrayElement(authorIds),
            status: faker_1.faker.helpers.arrayElement(STATUS_VALUES),
        }));
        return Jm_News_1.JmNews.bulkCreate(newsPayload);
    });
}
function runSeed() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield db_1.sequelize.authenticate();
            const authors = yield seedAuthors();
            const authorIds = authors.map((author) => author.id);
            yield seedNews(authorIds);
            console.info("Seeding completed successfully.");
        }
        catch (error) {
            console.error("Error during seeding:", error);
            throw error;
        }
        finally {
            yield db_1.sequelize.close();
        }
    });
}
void runSeed();
