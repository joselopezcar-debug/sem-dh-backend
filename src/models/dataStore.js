const crypto = require('crypto');

// Simulación de establecimientos de salud públicos en Lima Centro[cite: 4, 5]
const establecimientos = [
  {
    id: 'hosp-001',
    nombre: 'Hospital Nacional Dos de Mayo',
    jurisdiccion: 'Lima Centro',
    gmailContacto: 'dosdemayo@minsa.gob.pe',
    coordenadas: { lat: -12.056, lng: -77.018 },
    disponibilidad: {
      camasUciLibres: 3,
      especialistasTurno: ['Neurocirugía', 'Cirugía General']
    }
  },
  {
    id: 'hosp-002',
    nombre: 'Hospital Loayza',
    jurisdiccion: 'Lima Centro',
    gmailContacto: 'loayza@minsa.gob.pe',
    coordenadas: { lat: -12.048, lng: -77.042 },
    disponibilidad: {
      camasUciLibres: 1,
      especialistasTurno: ['Traumatología', 'Intensivista']
    }
  }
];

// Almacén in-memory de solicitudes registradas[cite: 3]
const solicitudes = [];

module.exports = {
  establecimientos,
  solicitudes,
  generarToken: () => crypto.randomBytes(16).toString('hex')
};
