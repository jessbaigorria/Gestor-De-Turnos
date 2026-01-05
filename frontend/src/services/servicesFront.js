import axios from 'axios'

const URLbase = 'http://localhost:3000'

const obtenerTodo = async (filtros) =>{
    const params = new URLSearchParams(filtros).toString()
    const response = await axios.get(`${URLbase}/turnos/futuros?${params}`)
    return response.data
}

const obtenerPorId = async (id) => {
    const response = await axios.get(`${URLbase}/turnos/${id}`)
    return response.data
}

const obtenerCentros = async () => {
    const response = await axios.get(`${URLbase}/centros`)
    return response.data
}

const borrar = async (id) => {
    await axios.delete(`${URLbase}/turnos/${id}`)
}

const crear = async (data) => {
    const response = await axios.post(`${URLbase}/turnos`, data)
    return response.status
}

const modificar = async (id, data) => {
    const response = await axios.put(`${URLbase}/turnos/${id}`, data)
    return response.data
}

export default{
    obtenerTodo,
    obtenerCentros,
    borrar,
    crear,
    obtenerPorId,
    modificar
}