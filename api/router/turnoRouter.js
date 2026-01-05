import express from "express";
import turnoService from "../services/turnoService.js";

const router = express.Router();

// obtener todo
router.get('/', async (req, res) => {
    try {
        const turno = await turnoService.obtenerTodo()
        res.json(turno)
    } catch (error) {
         res.status(500).json({ error: error.message })
    }
})

// obtener los turnos futuros
router.get('/futuros', async (req, res) => {
    try {
        const turno = await turnoService.obtenerTurnosFuturos(req.query)
        res.json(turno)
    } catch (error) {
         res.status(500).json({ error: error.message })
    }
})

// obtener por id
router.get('/:id', async (req, res) => {
    try {
        const turno = await turnoService.obtenerPorId(req.params.id)
        res.json(turno)
    } catch (error) {
         res.status(500).json({ error: error.message })
    }
})

// borrar
router.delete('/:id', async (req, res) => {
    try {
        await turnoService.eliminar(parseInt(req.params.id))
        res.status(204).end()
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// crear 
router.post('/', async (req, res)=>{
    try {
        const creado = await turnoService.crear(req.body)
        res.status(201).json(creado)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

// modificar 
router.put('/:id', async (req, res) => {
    try {
        const modificado = await turnoService.modificar(parseInt(req.params.id), req.body)
        res.json(modificado)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

export default router