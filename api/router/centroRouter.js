import express from "express";
import centroService from "../services/centroService.js";

const router = express.Router();
  
// obtener todo
router.get('/', async (req, res) => {
    try {
        const centro = await centroService.obtenerTodo()
        res.json(centro)
    } catch (error) {
         res.status(500).json({ error: error.message })
    }
})

export default router