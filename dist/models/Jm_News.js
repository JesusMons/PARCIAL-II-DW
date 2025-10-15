"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JmNews = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../database/db");
const Jm_Author_1 = require("./Jm_Author");
class JmNews extends sequelize_1.Model {
}
exports.JmNews = JmNews;
JmNews.init({
    abstract: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: { msg: "Abstract cannot be empty" } },
    },
    content_news: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
        validate: { notEmpty: { msg: "Content cannot be empty" } },
    },
    author_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: { model: "jm_authors", key: "id" },
    },
    status: {
        type: sequelize_1.DataTypes.ENUM("ACTIVE", "INACTIVE"),
        allowNull: false,
        defaultValue: "ACTIVE",
    },
}, {
    tableName: "jm_news",
    sequelize: db_1.sequelize,
    timestamps: false,
});
Jm_Author_1.Jm_Author.hasMany(JmNews, { foreignKey: "author_id", sourceKey: "id" });
JmNews.belongsTo(Jm_Author_1.Jm_Author, { foreignKey: "author_id", targetKey: "id" });
