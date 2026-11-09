const dataStore = require('../models/dataStore');

/**
 * Obtiene el listado completo de establecimientos registrados.
 * GET /api/establecimientos
 */
const obtenerEstablecimientos = (req, res) => {
  try {
    const establecimientos = dataStore.establecimientos || [];
    return res.status(200).json({
      ok: true,
      establecimientos
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error interno al obtener el catálogo de establecimientos',
      error: error.message
    });
  }
};

/**
 * Obtiene el detalle de un establecimiento específico por su ID.
 * GET /api/establecimientos/:id
 */
const obtenerEstablecimientoPorId = (req, res) => {
  try {
    const { id } = req.params;
    const establecimientos = dataStore.establecimientos || [];
    const establecimiento = establecimientos.find(item => item.id === id);

    if (!establecimiento) {
      return res.status(404).json({
        ok: false,
        mensaje: `No se encontró el establecimiento con ID: ${id}`
      });
    }

    return res.status(200).json({
      ok: true,
      establecimiento
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error interno al consultar el establecimiento',
      error: error.message
    });
  }
};

module.exports = {
  obtenerEstablecimientos,
  obtenerEstablecimientoPorId
};