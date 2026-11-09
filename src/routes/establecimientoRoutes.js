const express = require('express');
const router = express.Router();
const {
  obtenerEstablecimientos,
  obtenerEstablecimientoPorId
} = require('../controllers/establecimientoController');

// Ruta principal para obtener la lista completa
router.get('/', obtenerEstablecimientos);

// Ruta secundaria para consulta por ID
router.get('/:id', obtenerEstablecimientoPorId);

module.exports = router;