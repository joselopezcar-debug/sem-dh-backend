// src/models/dataStore.js
const crypto = require('crypto');

const hashPassword = (password) => {
  return crypto.createHash('sha256').update(password).digest('hex');
};

const dataStore = {
  hashPassword,
  usuarios: [
    {
      id: 'USR-001',
      nombre: 'Administrador General',
      correo: 'admin@semdh.gob.pe',
      password: hashPassword('admin123'),
      rol: 'admin',
      establecimientoId: null // El admin supervisa todos los centros
    },
    {
      id: 'USR-002',
      nombre: 'Gestor Centro Norte',
      correo: 'norte@semdh.gob.pe',
      password: hashPassword('norte123'),
      rol: 'solicitante',
      establecimientoId: 'EST-001'
    },
    {
      id: 'USR-003',
      nombre: 'Gestor Hospital Central',
      correo: 'central@semdh.gob.pe',
      password: hashPassword('central123'),
      rol: 'solicitante',
      establecimientoId: 'EST-002'
    },
    {
      id: 'USR-004',
      nombre: 'Gestor Posta Sur',
      correo: 'sur@semdh.gob.pe',
      password: hashPassword('sur123'),
      rol: 'solicitante',
      establecimientoId: 'EST-003'
    }
  ],
  sesiones: {},
  establecimientos: [
    {
      id: 'EST-001',
      nombre: 'Centro de Salud Norte',
      direccion: 'Av. Túpac Amaru 1240, Independencia',
      lat: -11.9901,
      lng: -77.0565,
      capacidad: 50,
      estado: 'Activo'
    },
    {
      id: 'EST-002',
      nombre: 'Hospital Central Distrital',
      direccion: 'Jr. Carabaya 450, Cercado de Lima',
      lat: -12.0464,
      lng: -77.0305,
      capacidad: 200,
      estado: 'Activo'
    },
    {
      id: 'EST-003',
      nombre: 'Posta Médica Sur',
      direccion: 'Av. Pachacútec 3410, Villa María del Triunfo',
      lat: -12.1625,
      lng: -76.9436,
      capacidad: 30,
      estado: 'Operativo'
    }
  ],
  solicitudes: [
    {
      id: 'SOL-1001',
      establecimientoId: 'EST-001',
      tipoServicio: 'Mantenimiento Preventivo',
      descripcion: 'Revisión del tablero eléctrico principal',
      correoSolicitante: 'central@semdh.gob.pe',
      estado: 'Pendiente',
      fechaCreacion: new Date().toISOString()
    }
  ]
};

module.exports = dataStore;