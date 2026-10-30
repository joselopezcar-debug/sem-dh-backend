const express = require('express');
const router = express.Router();
const { 
  crearSolicitud, 
  obtenerSolicitudPorToken, 
  responderSolicitud 
} = require('../controllers/solicitudController');

// Rutas asociadas a la gestión de emergencias[cite: 3]
router.post('/solicitudes', crearSolicitud);
router.get('/solicitudes/:token', obtenerSolicitudPorToken);
router.patch('/solicitudes/:token/responder', responderSolicitud);

module.exports = router;
