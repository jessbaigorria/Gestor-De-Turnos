import sequelize from "../db.js";
import { DataTypes, Model } from "sequelize";

class Centro extends Model { }

Centro.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "id"
        },
        nombre: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "nombre"
        },
        direccion: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "direccion"
        }
    }, {
    sequelize,
    modelName: "Centro",
    tableName: "Centro",
    timestamps: false
}
);


export default Centro;