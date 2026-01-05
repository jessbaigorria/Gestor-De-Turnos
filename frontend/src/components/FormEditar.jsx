import React from "react"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import servicesFront from "../services/servicesFront"

function FormEditar() {

    const { id } = useParams()
    const [formulario, setFormulario] = useState({
        profesional: '',
        especialidad: '',
        fecha: '',
        hora: '',
        consultorio: '',
        idCentro: ''
    })
    const [centros, setCentros] = useState([])
    const [mensajeError, setMensajeError] = useState('');

    const cargarCentros = async () => {
        const centros = await servicesFront.obtenerCentros()
        setCentros(centros)
    }

    useEffect(() => {
        async function obtenerTurno() {
            const data = await servicesFront.obtenerPorId(id)
            setFormulario(data)
        }
        obtenerTurno()
        cargarCentros()
    }, [id])



    const handleChange = (e) => {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        })
    }

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        

        // Validaciones simples de campos vacíos
        const { profesional, especialidad, fecha, hora, consultorio, idCentro } = formulario;
        if (!profesional || !especialidad || !fecha || !hora || !consultorio || !idCentro) {
            setMensajeError('⚠️ Todos los campos son obligatorios.');
            return;
        }

        try {
            setMensajeError('');
            await servicesFront.modificar(id, formulario);
            navigate('/');
        } catch (error) {
            if (error.response && error.response.data?.error) {
                setMensajeError(`❌ ${error.response.data.error}`);
            } else {
                setMensajeError('❌ Error al guardar los datos.');
            }
        }
    }


    return (
        <div className="container my-5">
            <div className="card shadow-lg">
                <div className="card-header bg-dark text-white">
                    <h4 className="mb-0">Editar Turno</h4>
                </div>
                <div className="card-body">
                    {mensajeError && (
                        <div className="alert alert-danger" role="alert">
                            {mensajeError}
                        </div>
                    )}
                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label">Profesional</label>
                            <input
                                type="text"
                                name="profesional"
                                className="form-control"
                                value={formulario.profesional}
                                onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Especialidad</label>
                            <input
                                type="text"
                                name="especialidad"
                                className="form-control"
                                placeholder="Ej: Pediatria"
                                value={formulario.especialidad}
                                onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Fecha</label>
                            <input
                                type="date"
                                name="fecha"
                                className="form-control"
                                value={formulario.fecha}
                                onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">hora</label>
                            <input className="form-control"
                                type="time"
                                name="hora"
                                value={formulario.hora}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">consultorio</label>
                            <input className="form-control"
                                type="text"
                                name="consultorio"
                                value={formulario.consultorio}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Centro</label>
                            <select className="form-select" onChange={handleChange} value={formulario.idCentro} name="idCentro" >
                                {centros.map((c) => (
                                    <option key={c.id} value={c.id}>{c.nombre}</option>
                                ))}
                            </select>
                        </div>


                        <div className="d-flex justify-content-end gap-2">
                            <button type="button" className="btn btn-secondary" onClick={() => (navigate('/'))}>
                                Cancelar
                            </button>
                            <button type="submit" className="btn btn-success" onClick={() => (navigate('/'))}>
                                Guardar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )


}

export default FormEditar