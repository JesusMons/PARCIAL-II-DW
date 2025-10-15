import { Model, DataTypes } from "sequelize";
import { sequelize } from "../database/db";

export class Jm_Author extends Model {
  public id!: number;
  public name!: string;
  public status!: "ACTIVE" | "INACTIVE";
}

export interface JmAuthorI {
  id?: number;
  name: string;
  status?: "ACTIVE" | "INACTIVE";
}

Jm_Author.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: { msg: "Name cannot be empty" } },
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      allowNull: false,
      defaultValue: "ACTIVE",
    },
  },
  {
    tableName: "jm_authors",
    sequelize,
    timestamps: false,
  }
);