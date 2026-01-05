import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form";
import servicesFront from "../services/servicesFront";
import { useNavigate, useParams } from "react-router-dom";

function FormAlta() {
    const { id } = useParams();
    const { register, handleSubmit, setValue, formState: { errors } } = useForm()

    const [centros, setCentros] = useState([])
    const [mensajeExito, setMensajeExito] = useState(false);
    const [mensajeError, setMensajeError] = useState('');

    const cargarCentros = async () => {
        const centros = await servicesFront.obtenerCentros();
        setCentros(centros)
    }

    const onSubmit = async (data) => {
        try {
            setMensajeError(''); // limpiar errores anteriores
            const status = await servicesFront.crear(data);
            if (status === 201) {
                setMensajeExito(true);
                setTimeout(() => navigate('/'), 2000);
            } else {
                setMensajeError("La creación no fue exitosa");
            }
        } catch (error) {
            if (error.response && error.response.data?.error) {
                setMensajeError(error.response.data.error); // mensaje del backend
            } else {
                setMensajeError("Ocurrió un error inesperado al cargar el turno.");
            }
        }
    }

    useEffect(() => {
        cargarCentros()
        if (id) {
            servicesFront.obtenerPorId(id).then((turno) => {
                // Precargar campos, excepto fecha y hora
                setValue("profesional", turno.profesional);
                setValue("especialidad", turno.especialidad);
                setValue("consultorio", turno.consultorio);
                setValue("idCentro", turno.idCentro);
            });
        }
    }, [])

    const navigate = useNavigate()


    return (
        <div className="container my-5">
            <div className="card shadow-lg">
                <div className="card-header bg-dark text-white">
                    <h4 className="mb-0">Registro de Turnos</h4>
                </div>
                <div className="card-body">
                    {mensajeExito && (
                        <div className="alert alert-success" role="alert">
                            ✅ El turno se cargo correctamente.
                        </div>
                    )}
                    {mensajeError && (
                        <div className="alert alert-danger" role="alert">
                            ❌ {mensajeError}
                        </div>
                    )}
                    <form onSubmit={handleSubmit(onSubmit)} >

                        <div className="mb-3">
                            <label className="form-label" id="profesional">Profesional</label>
                            <input className="form-control"
                                type="text"
                                placeholder="Nombre del profesional"
                                id="profesional"
                                {...register('profesional', { required: 'El nombre del profesional no puede estar vacio' })} />
                            {errors.profesional && <p>{errors.profesional.message}</p>}

                        </div>

                        <div className="mb-3">
                            <label className="form-label">Especialidad</label>
                            <input className="form-control"
                                type="text"
                                placeholder="Tipo de especialidad"
                                {...register('especialidad', { required: 'La especialidad no puede estar vacia' })} />
                            {errors.especialidad && <p>{errors.especialidad.message}</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Fecha</label>
                            <input className="form-control"
                                type="date"
                                {...register('fecha', { required: 'La fecha debe ser futura' })} />
                            {errors.fecha && <p>{errors.fecha.message}</p>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Hora</label>
                            <input
                                className="form-control"
                                type="time"
                                {...register('hora', { required: 'La hora debe ser válida' })}
                            />
                            {errors.hora && <p>{errors.hora.message}</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label" id="consultorio">Consultorio</label>
                            <input className="form-control"
                                type="text"
                                placeholder="Nombre del consultorio"
                                id="consultorio"
                                {...register('consultorio', { required: 'El consultorio no puede estar vacio' })} />
                            {errors.consultorio && <p>{errors.consultorio.message}</p>}

                        </div>

                        <div className="mb-3">
                            <label className="form-label">Centro</label>
                            <select className="form-select"
                                {...register('idCentro', { required: 'Se debe elegir un centro' })}>
                                <option value=''>Seleccione un centro</option>
                                {centros.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.nombre}
                                    </option>
                                ))}
                            </select>
                            {errors.idCentro && <p>{errors.idCentro.message}</p>}
                        </div>

                        <div className="d-flex justify-content-end gap-2">
                            <button type="button" className="btn btn-secondary" onClick={() => (navigate('/'))}>
                                Cancelar
                            </button>
                            <button type="submit" className="btn btn-success">
                                Guardar Partida
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );




}

export default FormAlta