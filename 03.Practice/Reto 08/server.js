import express from 'express';
import 'dotenv/config'; // Carga las variables de entorno de .env
import connectDB from './src/config/database.js';
import apiRoutes from './src/routes/index.js';

// 1. Inicializar la aplicación Express
const app = express();
const PORT = process.env.PORT || 4000;

// 2. Conectar a la base de datos
connectDB();

// 3. Middlewares
// Permite a Express entender JSON en el cuerpo de las peticiones
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// 4. Rutas de la API
app.use('/api', apiRoutes);

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.send('¡Bienvenido a la API de la Biblioteca!');
});

// 5. Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto http://localhost:${PORT}`);
});