// src/routes/solicitudRoutes.js
const express = require('express');
const router = express.Router();
const {
  obtenerSolicitudes,
  crearSolicitud,
  actualizarSolicitud,
  eliminarSolicitud
} = require('../controllers/solicitudController');

router.get('/', obtenerSolicitudes);
router.post('/', crearSolicitud);
router.put('/:id', actualizarSolicitud);
router.delete('/:id', eliminarSolicitud);

module.exports = router;