import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db";
import { Jm_Author } from "./Jm_Author";

export class JmNews extends Model {
  public id!: number;
  public ["abstract"]!: string;
  public content_news!: string;
  public author_id!: number;
  public status!: "ACTIVE" | "INACTIVE";
}

export interface JmNewsI {
  id?: number;
  abstract: string;
  content_news: string;
  author_id: number;
  status?: "ACTIVE" | "INACTIVE";
}

JmNews.init(
  {
    abstract: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: { msg: "Abstract cannot be empty" } },
    },
    content_news: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: { msg: "Content cannot be empty" } },
    },
    author_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "jm_authors", key: "id" },
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      allowNull: false,
      defaultValue: "ACTIVE",
    },
  },
  {
    tableName: "jm_news",
    sequelize,
    timestamps: false,
  }
);

Jm_Author.hasMany(JmNews, { foreignKey: "author_id", sourceKey: "id" });
JmNews.belongsTo(Jm_Author, { foreignKey: "author_id", targetKey: "id" });
