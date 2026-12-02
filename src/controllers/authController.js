// src/controllers/authController.js
const crypto = require('crypto');
const dataStore = require('../models/dataStore');

const registrarUsuario = (req, res) => {
  try {
    const {
      nombre,
      correo,
      password,
      rol,
      nombreCentro,
      direccionCentro,
      capacidadCentro,
      lat,
      lng
    } = req.body;

    if (!nombre || !correo || !password) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Los campos nombre, correo y contraseña son obligatorio.'
      });
    }

    const existe = dataStore.usuarios.find(u => u.correo.toLowerCase() === correo.toLowerCase());
    if (existe) {
      return res.status(409).json({
        ok: false,
        mensaje: 'El correo electrónico ya se encuentra registrado.'
      });
    }

    const rolFinal = rol === 'admin' ? 'admin' : 'solicitante';
    let establecimientoIdAsignado = null;

    // Si se registra un nuevo centro público, crear el establecimiento en la red
    if (rolFinal === 'solicitante') {
      if (!nombreCentro || !direccionCentro || !lat || !lng) {
        return res.status(400).json({
          ok: false,
          mensaje: 'Debe ingresar nombre, dirección, latitud y longitud del centro público.'
        });
      }

      const latNum = parseFloat(lat);
      const lngNum = parseFloat(lng);

      if (isNaN(latNum) || isNaN(lngNum)) {
        return res.status(400).json({
          ok: false,
          mensaje: 'Las coordenadas de latitud y longitud deben ser valores numéricos válidos.'
        });
      }

      const nuevoEstId = `EST-${String(dataStore.establecimientos.length + 1).padStart(3, '0')}`;

      const nuevoEstablecimiento = {
        id: nuevoEstId,
        nombre: nombreCentro.trim(),
        direccion: direccionCentro.trim(),
        lat: latNum,
        lng: lngNum,
        capacidad: Number(capacidadCentro) || 50,
        estado: 'Activo'
      };

      dataStore.establecimientos.push(nuevoEstablecimiento);
      establecimientoIdAsignado = nuevoEstId;
    }

    const nuevoUsuario = {
      id: `USR-${String(dataStore.usuarios.length + 1).padStart(3, '0')}`,
      nombre: nombre.trim(),
      correo: correo.toLowerCase().trim(),
      password: dataStore.hashPassword(password),
      rol: rolFinal,
      establecimientoId: establecimientoIdAsignado
    };

    dataStore.usuarios.push(nuevoUsuario);
    if (typeof dataStore.guardarDatos === 'function') {
      dataStore.guardarDatos();
    }

    return res.status(201).json({
      ok: true,
      mensaje: 'Centro y cuenta registrados exitosamente. Ya puede iniciar sesión.',
      usuario: {
        id: nuevoUsuario.id,
        nombre: nuevoUsuario.nombre,
        correo: nuevoUsuario.correo,
        rol: nuevoUsuario.rol,
        establecimientoId: nuevoUsuario.establecimientoId
      }
    });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error en el servidor', error: error.message });
  }
};

const loginUsuario = (req, res) => {
  try {
    const { correo, password } = req.body;

    if (!correo || !password) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Ingrese su correo y contraseña.'
      });
    }

    const usuario = dataStore.usuarios.find(
      u => u.correo.toLowerCase() === correo.toLowerCase().trim() && u.password === dataStore.hashPassword(password)
    );

    if (!usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'Credenciales incorrectas.'
      });
    }

    const token = crypto.randomBytes(24).toString('hex');
    const datosSesion = {
      id: usuario.id,
      nombre: usuario.nombre,
      correo: usuario.correo,
      rol: usuario.rol,
      establecimientoId: usuario.establecimientoId || null
    };

    dataStore.sesiones[token] = datosSesion;

    return res.status(200).json({
      ok: true,
      mensaje: `Bienvenido, ${usuario.nombre}`,
      token,
      usuario: datosSesion
    });
  } catch (error) {
    console.error('Error detallado en registro:', error);
    return res.status(500).json({ ok: false, mensaje: `Error en el servidor: ${error.message}` });
  }
};

module.exports = { registrarUsuario, loginUsuario };