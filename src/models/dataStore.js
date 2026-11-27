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
      rol: 'admin'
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
      correoSolicitante: 'admin@semdh.gob.pe',
      estado: 'Pendiente',
      fechaCreacion: new Date().toISOString()
    }
  ]
};

module.exports = dataStore;