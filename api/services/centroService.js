import centroRepository from "../repositories/centroRepository.js";

class centroService {
    async obtenerTodo() {
        return await centroRepository.obtenerTodo()
    }
}
export default new centroService()