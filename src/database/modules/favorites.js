import { DataTypes } from "sequelize";
import conection from "../database.js";

//Favorites (nombre en codigo), favorites (como se guarda en la bd siempre en minusculas)
const Favorites = conection.define("favorites", {
  id: {
    name: "Id_register",
    type: DataTypes.INTEGER(4),
    primaryKey: true,
    autoIncrement: true,
  },
  State: {
    name: "State_Favorite", // 0 no es fav, 1 es fav
    type: DataTypes.TINYINT, //booleanos
    defaultValue: 1
  },
  idApi: {
    name: "Id_api",
    type: DataTypes.INTEGER(4),
    unique: true
  }
});

export { Favorites };
