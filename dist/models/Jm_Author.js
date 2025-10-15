"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Jm_Author = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../database/db");
class Jm_Author extends sequelize_1.Model {
}
exports.Jm_Author = Jm_Author;
Jm_Author.init({
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: { msg: "Name cannot be empty" } },
    },
    status: {
        type: sequelize_1.DataTypes.ENUM("ACTIVE", "INACTIVE"),
        allowNull: false,
        defaultValue: "ACTIVE",
    },
}, {
    tableName: "jm_authors",
    sequelize: db_1.sequelize,
    timestamps: false,
});
