import express from 'express';
import JoyaController from '../src/controllers/joyaController.js';
import reporteConsultas from '../src/middlewares/reporte.js';

const router = express.Router();

// Rutas para joyas con middleware de reportes
router.get('/joyas', reporteConsultas, JoyaController.getAllJoyas);
router.get('/joyas/filtros', reporteConsultas, JoyaController.getJoyasConFiltros);

export default router;
