import sequelize from "../db.js";
import { DataTypes, Model } from "sequelize";
import Centro from "./centroModel.js";

class Turno extends Model { }

Turno.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "id"
        },
        profesional: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "profesional"
        },
        especialidad: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "especialidad"
        },
        fecha: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            field: "fecha",
            timestamps: false
        },
        hora: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "hora"
        },
        consultorio: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "consultorio"
        },
        idCentro: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "idCentro"
        },
    }, {
    sequelize,
    modelName: "Turno",
    tableName: "Turno",
    timestamps: false
}
);

Turno.belongsTo(Centro, {foreignKey: "idCentro", as: "Centro"});

export default Turno;