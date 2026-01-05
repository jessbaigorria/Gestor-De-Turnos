import Centro from "../models/centroModel.js";
import { Op } from "sequelize";

class centroRepository{
    constructor() {
        this.model = Centro;
    }

    async obtenerTodo() {
        return this.model.findAll();
    }
}

export default new centroRepository()