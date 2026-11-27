// src/controllers/solicitudController.js
const dataStore = require('../models/dataStore');
const { enviarNotificacionSolicitud } = require('../services/emailService');

const obtenerSolicitudes = (req, res) => {
  return res.status(200).json({
    ok: true,
    solicitudes: dataStore.solicitudes
  });
};

const crearSolicitud = async (req, res) => {
  try {
    const { establecimientoId, tipoServicio, descripcion, correoSolicitante } = req.body;

    if (!establecimientoId || !tipoServicio || !descripcion) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Faltan campos obligatorios (establecimientoId, tipoServicio, descripcion).'
      });
    }

    const establecimiento = dataStore.establecimientos.find(e => e.id === establecimientoId);
    if (!establecimiento) {
      return res.status(404).json({
        ok: false,
        mensaje: 'El establecimiento seleccionado no existe.'
      });
    }

    const nuevaSolicitud = {
      id: `SOL-${1000 + dataStore.solicitudes.length + 1}`,
      establecimientoId,
      tipoServicio,
      descripcion,
      correoSolicitante: correoSolicitante || 'admin@semdh.gob.pe',
      estado: 'Pendiente',
      fechaCreacion: new Date().toISOString()
    };

    dataStore.solicitudes.push(nuevaSolicitud);

    // Enviar notificación por correo sin bloquear la respuesta rápida si demora
    enviarNotificacionSolicitud({
      destinatario: nuevaSolicitud.correoSolicitante,
      asunto: `[SEM-DH] Solicitud Registrada: ${nuevaSolicitud.id}`,
      solicitud: nuevaSolicitud,
      nombreEstablecimiento: establecimiento.nombre,
      esActualizacion: false
    });

    return res.status(201).json({
      ok: true,
      mensaje: 'Solicitud registrada y notificación enviada.',
      solicitud: nuevaSolicitud
    });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al crear solicitud', error: error.message });
  }
};

const actualizarSolicitud = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    const solicitud = dataStore.solicitudes.find(s => s.id === id);
    if (!solicitud) {
      return res.status(404).json({ ok: false, mensaje: 'Solicitud no encontrada.' });
    }

    if (estado) {
      solicitud.estado = estado;
    }

    const establecimiento = dataStore.establecimientos.find(e => e.id === solicitud.establecimientoId);

    // Notificar cambio de estado al correo del solicitante
    if (solicitud.correoSolicitante) {
      enviarNotificacionSolicitud({
        destinatario: solicitud.correoSolicitante,
        asunto: `[SEM-DH] Estado Actualizado (${solicitud.estado}): ${solicitud.id}`,
        solicitud,
        nombreEstablecimiento: establecimiento ? establecimiento.nombre : solicitud.establecimientoId,
        esActualizacion: true
      });
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Estado de solicitud actualizado.',
      solicitud
    });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al actualizar solicitud', error: error.message });
  }
};

const eliminarSolicitud = (req, res) => {
  const { id } = req.params;
  const index = dataStore.solicitudes.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ ok: false, mensaje: 'Solicitud no encontrada.' });
  }

  dataStore.solicitudes.splice(index, 1);
  return res.status(200).json({ ok: true, mensaje: 'Solicitud eliminada correctamente.' });
};

module.exports = {
  obtenerSolicitudes,
  crearSolicitud,
  actualizarSolicitud,
  eliminarSolicitud
};