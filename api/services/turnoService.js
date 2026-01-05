import turnoRepository from "../repositories/turnoRepository.js";
import { Op } from "sequelize";

class TurnoService {

    async obtenerTodo() {
        return await turnoRepository.obtenerTodo()

    }

    async obtenerTurnosFuturos(filtros) {
        return await turnoRepository.obtenerTurnosFuturos(filtros)
    }

    async obtenerPorId(id) {
        return await turnoRepository.obtenerPorId(id)
    }

    async eliminar(id) {
        return await turnoRepository.eliminar(id)
    }

    async modificar(id, data) {
        this.validarFecha(data.fecha); 
        await this.validarTurnoExistente({ ...data, id });

        return await turnoRepository.modificar(id, data);
    }

    async crear(data) {
        this.validarFecha(data.fecha); 
        await this.validarTurnoExistente(data);

        return await turnoRepository.crear(data);
    }

    //VALIDACIONES

    //valida que no exita turno repetido
    async validarTurnoExistente({ id, profesional, fecha, hora, consultorio }) {
        const turnoExistente = await turnoRepository.buscarUno({
            profesional,
            hora,
            consultorio,
            fecha, 
            ...(id && { id: { [Op.ne]: id } })
        });

        if (turnoExistente) {
            throw new Error('Ya existe un turno con ese profesional, fecha, hora y consultorio');
        }
    }

    //valida fecha no sea menor a la actual
    validarFecha(fecha) {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        const fechaComparar = new Date(fecha);

        if (fechaComparar < hoy) {
            throw new Error('La fecha no puede ser anterior a la actual');
        }
    }
}

export default new TurnoService()