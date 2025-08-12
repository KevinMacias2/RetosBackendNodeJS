import express from 'express';
import dotenv from 'dotenv';

import { connectDB } from './src/config/database.js';
import apiRoutes from './src/routes/index.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

// Middlewares
app.use(express.json()); 

// Rutas de la API
app.get('/', (req, res) => {
  res.send('API de Biblioteca funcionando correctamente');
});
app.use('/api', apiRoutes); 

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});