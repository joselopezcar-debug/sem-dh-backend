const { solicitudes, establecimientos, generarToken } = require('../models/dataStore');

// 1. Crear Emergencia y Emitir Solicitud (Pantalla 'Inicio')[cite: 4, 5]
const crearSolicitud = (req, res) => {
  const {
    establecimientoOrigen,
    tipoEmergencia,
    prioridad,
    necesidadesAtencion,
    observaciones,
    establecimientoReceptorId
  } = req.body;

  // Validación de campos mínimos obligatorios
  if (!establecimientoOrigen || !tipoEmergencia || !prioridad || !establecimientoReceptorId) {
    return res.status(400).json({ 
      ok: false, 
      mensaje: 'Faltan campos obligatorios para registrar la emergencia' 
    });
  }

  const receptor = establecimientos.find(e => e.id === establecimientoReceptorId);
  if (!receptor) {
    return res.status(404).json({ ok: false, mensaje: 'Hospital receptor no encontrado' });
  }

  const token = generarToken(); // Token de acceso único para la URL de /page[cite: 3, 6]

  const nuevaSolicitud = {
    id: `sol-${solicitudes.length + 1}`,
    token,
    informacionGeneral: {
      establecimientoOrigen,
      tipoEmergencia,
      prioridad
    },
    necesidadesAtencion: necesidadesAtencion || [], // ['Neurocirugía', 'Cama en UCI', etc.][cite: 4, 5]
    observaciones: observaciones || '',
    hospitalReceptor: {
      id: receptor.id,
      nombre: receptor.nombre,
      gmailContacto: receptor.gmailContacto
    },
    estado: 'PENDIENTE', // PENDIENTE, ACEPTADA, RECHAZADA[cite: 3]
    fechaCreacion: new Date().toISOString(),
    fechaRespuesta: null
  };

  solicitudes.push(nuevaSolicitud);

  return res.status(201).json({
    ok: true,
    mensaje: 'Solicitud de recepción registrada correctamente',
    solicitud: nuevaSolicitud,
    // Enlace que se enviará por correo en la siguiente etapa[cite: 3, 6]
    enlaceDirecto: `http://localhost:3000/page?token=${token}`
  });
};

// 2. Obtener Detalle por Token (Pantalla '/page')[cite: 4, 6]
const obtenerSolicitudPorToken = (req, res) => {
  const { token } = req.params;
  const solicitud = solicitudes.find(s => s.token === token);

  if (!solicitud) {
    return res.status(404).json({ ok: false, mensaje: 'Solicitud no encontrada o enlace inválido' });
  }

  return res.status(200).json({
    ok: true,
    solicitud
  });
};

// 3. Responder Aceptar / Rechazar Solicitud (Pantalla '/page')[cite: 4, 6]
const responderSolicitud = (req, res) => {
  const { token } = req.params;
  const { accion } = req.body; // 'ACEPTAR' o 'RECHAZAR'[cite: 4, 6]

  const solicitud = solicitudes.find(s => s.token === token);

  if (!solicitud) {
    return res.status(404).json({ ok: false, mensaje: 'Solicitud no encontrada' });
  }

  if (solicitud.estado !== 'PENDIENTE') {
    return res.status(400).json({ 
      ok: false, 
      mensaje: `La solicitud ya se encuentra en estado ${solicitud.estado}` 
    });
  }

  if (accion === 'ACEPTAR') {
    solicitud.estado = 'ACEPTADA';
  } else if (accion === 'RECHAZAR') {
    solicitud.estado = 'RECHAZADA';
  } else {
    return res.status(400).json({ ok: false, mensaje: 'Acción no válida. Use ACEPTAR o RECHAZAR' });
  }

  solicitud.fechaRespuesta = new Date().toISOString();

  return res.status(200).json({
    ok: true,
    mensaje: `Solicitud ${solicitud.estado.toLowerCase()} con éxito`,
    solicitud
  });
};

module.exports = {
  crearSolicitud,
  obtenerSolicitudPorToken,
  responderSolicitud
};
