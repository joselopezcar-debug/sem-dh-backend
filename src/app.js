require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const solicitudRoutes = require('./routes/solicitudRoutes');
const { establecimientos } = require('./models/dataStore');

const app = express();

app.use(cors());
app.use(express.json());

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../public')));

// Endpoints de la API
app.get('/api/establecimientos', (req, res) => {
  res.json({ ok: true, establecimientos });
});

app.use('/api', solicitudRoutes);

// Servir la vista de respuesta de la SPA
app.get('/page', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Escuchar en el puerto configurado y en la IP pública (0.0.0.0)
const PORT = process.env.PORT || 4000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor SEM-DH ejecutándose en http://0.0.0.0:${PORT}`);
});
