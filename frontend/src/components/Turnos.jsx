import React from 'react'
import { useState } from 'react';
import servicesFront from '../services/servicesFront';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


function Turnos() {

    const [datos, setDatos] = useState([])
    const [centros, setCentros] = useState([])
    const [filtros, setFiltros] = useState({
        profesional: '',
        especialidad: '',
        centro: '',
        fecha: ''
    })

    const navigate = useNavigate()

    const cargarDatos = async () => {
        const turnos = await servicesFront.obtenerTodo()
        setDatos(turnos)
    }

    const cargarCentros = async () => {
        const centros = await servicesFront.obtenerCentros()
        setCentros(centros)
    }

    const filtrar = async () => {
        const data = await servicesFront.obtenerTodo(filtros)
        setDatos(data)
    }
    const limpiarFiltros = async () => {
        setFiltros({
            profesional: '',
            especialidad: '',
            centro: '',
            fecha: ''
        })
        cargarDatos();
    }

    const eliminar = async (id) => {
        if (confirm("Seguro que quiere borrar?")) {
            await servicesFront.borrar(id)
        }
        filtrar()
    }

    useEffect(() => {
        cargarDatos()
        cargarCentros()
    }, [])

    return (
        <div className="container mt-4">

            <div className="container-fluid d-flex flex-md-row justify-content-between align-items-center">

                <nav>
                    <a href="/nueva" className="btn btn-success mb-2">
                        + Nueva Partida
                    </a>
                </nav>
            </div>
            <form className="mb-4">
                <div className="row g-3">
                    <div className="col-md-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Profesional"
                            value={filtros.profesional}
                            onChange={(e) => setFiltros({ ...filtros, profesional: e.target.value })}
                        />
                    </div>
                    <div className="col-md-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Especialidad"
                            value={filtros.especialidad}
                            onChange={(e) => setFiltros({ ...filtros, especialidad: e.target.value })}
                        />
                    </div>
                    <div className="col-md-3">
                        <select
                            className="form-select"
                            value={filtros.centro}
                            onChange={(e) => setFiltros({ ...filtros, centro: e.target.value })}
                        >
                            <option value="">Todos los centros</option>
                            {centros.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.nombre}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-3">
                        <input
                            type="date"
                            className="form-control"
                            value={filtros.fecha}
                            onChange={(e) => setFiltros({ ...filtros, fecha: e.target.value })}
                        />
                    </div>

                </div>
                <div className="col-12 d-flex justify-content-end gap-2">
                    <button type="button" className="btn btn-success mt-2" onClick={filtrar} >Filtrar</button>
                    <button type="button" className="btn btn-secondary mt-2" onClick={limpiarFiltros}>Limpiar</button>
                </div>
            </form>
            <table className="table table-striped table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Profesional</th>
                        <th>Especialidad</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Consultorio</th>
                        <th>Centro</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {datos.map((item) => {
                        const centro = centros.find(c => c.id === item.idCentro)
                        return (
                            <tr key={item.id}>
                                <td>{item.profesional}</td>
                                <td>{item.especialidad}</td>
                                <td>{item.fecha}</td>
                                <td>{item.hora}</td>
                                <td>{item.consultorio}</td>
                                <td>{centro ? centro.nombre : 'Centro no encontrado'}</td>
                                <td>
                                    <button className="btn btn-sm btn-outline-success me-2" onClick={() => navigate(`/editar/${item.id}`)}> Editar </button>
                                    <button className="btn btn-sm btn-outline-success me-2" onClick={() => navigate(`/duplicar/${item.id}`)}> Duplicar </button>
                                    <button className="btn btn-sm btn-outline-danger" onClick={() => eliminar(item.id)}> Eliminar </button>
                                </td>
                            </tr>)
                    })}
                </tbody>
            </table>
        </div>
    );

}

export default Turnos