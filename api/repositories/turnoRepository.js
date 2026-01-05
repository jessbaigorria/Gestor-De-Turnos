import Turno from "../models/turnoModel.js";
import Centro from "../models/centroModel.js";
import { Op } from "sequelize";

class TurnoRepository {

    constructor() {
        this.model = Turno;
    }

    //obtener todo
    async obtenerTodo() {
        return this.model.findAll({
            include: {
                model: Centro,
                as: "Centro"
            }
        });
    }

    //obtenerTurnosFuturos
    async obtenerTurnosFuturos({ profesional, especialidad, centro, fecha }) {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        const condiciones = []
        condiciones.push({ fecha: { [Op.gte]: hoy } })

        if (profesional) {
            condiciones.push({
                profesional: { [Op.like]: `%${profesional}%` }
            })
        }
        if (especialidad) {
            condiciones.push({
                especialidad: { [Op.like]: `%${especialidad}%` }
            });
        }
        if (centro) {
            condiciones.push({
                idCentro: centro
            });
        }
        if (fecha) {
            // Normalizar la fecha inicial (00:00)
            const [anio, mes, dia] = fecha.split('-').map(Number);
            const fechaInicio = new Date(anio, mes - 1, dia, 0, 0, 0);
            const fechaFin = new Date(anio, mes - 1, dia + 1, 0, 0, 0);

            if (fechaInicio >= hoy) {
                condiciones.push({
                    fecha: {
                        [Op.gte]: fechaInicio,
                        [Op.lt]: fechaFin
                    }
                });
            }
        }

        return this.model.findAll({
            where: { [Op.and]: condiciones },
            include: {
                model: Centro,
                as: "Centro"
            }
        });
    }

    async buscarUno(condiciones) {
        return this.model.findOne({
            where: condiciones
        });
    }

    //crear
    async crear(data) {
        return this.model.create(data);
    }

    async obtenerPorId(id) {
        return this.model.findByPk(id, {
            include: {
                model: Centro,
                as: "Centro"
            }
        });
    }

    //modificar
    async modificar(id, data) {
        const i = await this.obtenerPorId(id);
        if (!i) {
            throw new Error(`No existe Turno con id:${i}`);
        }
        return i.update(data);
    }

    //eliminar
    async eliminar(id) {
        const i = await this.obtenerPorId(id)
        if (!i) throw new Error(`No existe Turno con id:${i}`);
        return await i.destroy();
    }
}

export default new TurnoRepository();