const express = require('express');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware para procesar JSON y datos de formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos de la Single Page Application (SPA)
app.use(express.static(path.join(__dirname, '../public')));

// Importar módulos de rutas
const establecimientoRoutes = require('./routes/establecimientoRoutes');
const solicitudRoutes = require('./routes/solicitudRoutes');

//importar auditoría
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Vincular enrutadores REST
app.use('/api/establecimientos', establecimientoRoutes);
app.use('/api/solicitudes', solicitudRoutes);

// Servidor escuchando en la interfaz pública
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor SEM-DH ejecutándose en http://0.0.0.0:${PORT}`);
});