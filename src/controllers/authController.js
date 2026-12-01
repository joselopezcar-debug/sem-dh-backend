// src/controllers/authController.js
const crypto = require('crypto');
const dataStore = require('../models/dataStore');

const registrarUsuario = (req, res) => {
  try {
    const { nombre, correo, password, rol, establecimientoId } = req.body;

    if (!nombre || !correo || !password) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Todos los campos (nombre, correo, password) son obligatorios.'
      });
    }

    const rolFinal = rol === 'admin' ? 'admin' : 'solicitante';
    if (rolFinal === 'solicitante' && !establecimientoId) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Debe seleccionar el establecimiento o localidad al que pertenece.'
      });
    }

    const existe = dataStore.usuarios.find(u => u.correo.toLowerCase() === correo.toLowerCase());
    if (existe) {
      return res.status(409).json({
        ok: false,
        mensaje: 'El correo electrónico ya se encuentra registrado.'
      });
    }

    const nuevoUsuario = {
      id: `USR-${String(dataStore.usuarios.length + 1).padStart(3, '0')}`,
      nombre,
      correo: correo.toLowerCase(),
      password: dataStore.hashPassword(password),
      rol: rolFinal,
      establecimientoId: rolFinal === 'admin' ? null : establecimientoId
    };

    dataStore.usuarios.push(nuevoUsuario);

    return res.status(201).json({
      ok: true,
      mensaje: 'Usuario registrado exitosamente.',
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
      u => u.correo.toLowerCase() === correo.toLowerCase() && u.password === dataStore.hashPassword(password)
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
    return res.status(500).json({ ok: false, mensaje: 'Error al iniciar sesión', error: error.message });
  }
};

module.exports = { registrarUsuario, loginUsuario };