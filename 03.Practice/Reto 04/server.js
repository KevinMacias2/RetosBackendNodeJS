import express from 'express';
import { encontrarMayor, procesarNumeros } from './utils/encontrarMayor.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/mayor', (req, res) => {
  try {
    const numerosParam = req.query.numeros;
    
    if (!numerosParam) {
      return res.status(400).json({
        error: 'El parámetro "numeros" es requerido',
        ejemplo: 'GET /mayor?numeros=5,3,9,1'
      });
    }
    
    const numerosArray = procesarNumeros(numerosParam);
    
    const mayor = encontrarMayor(numerosArray);
    
    res.json({
      numeros: numerosArray,
      mayor: mayor
    });
    
  } catch (error) {
    res.status(400).json({
      error: error.message,
      ejemplo: 'GET /mayor?numeros=5,3,9,1'
    });
  }
});

app.post('/mayor', (req, res) => {
  try {
    const { numeros } = req.body;
    
    if (!numeros || !Array.isArray(numeros)) {
      return res.status(400).json({
        error: 'Se requiere un arreglo "numeros" en el body',
        ejemplo: '{ "numeros": [5, 3, 9, 1] }'
      });
    }
    
    const mayor = encontrarMayor(numeros);
    
    const numerosOrdenados = [...numeros].sort((a, b) => b - a);
    
    res.json({
      numeros: numeros,
      mayor: mayor,
      numerosOrdenados: numerosOrdenados
    });
    
  } catch (error) {
    res.status(400).json({
      error: error.message,
      ejemplo: '{ "numeros": [5, 3, 9, 1] }'
    });
  }
});

app.get('/', (req, res) => {
  res.json({
    mensaje: 'Servidor para encontrar el número mayor',
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    rutasDisponibles: ['GET /', 'GET /mayor', 'POST /mayor']
  });
});

/**
 * Iniciar el servidor
 *  http://localhost:${PORT}/mayor?numeros=5,3,9,1`
 */
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});