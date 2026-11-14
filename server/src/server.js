import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`
======================================================
  JJM Tecnologías Innovadoras S.A. de C.V.
  Servidor Backend API v1 listo y operativo
  ----------------------------------------------------
  Puerto: ${PORT}
  Ambiente: ${process.env.NODE_ENV || 'development'}
  Endpoint Health: http://localhost:${PORT}/api/v1/health
  Endpoint Servicios: http://localhost:${PORT}/api/v1/services
======================================================
  `);
});

