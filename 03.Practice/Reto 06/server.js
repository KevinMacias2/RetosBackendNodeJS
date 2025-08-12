const express = require('express');
const contarController = require('./controllers/contarController');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    mensaje: 'Servidor funcionando correctamente',
    rutas: [
      'POST /contar - Contar propiedades de un objeto'
    ]
  });
});

// Ruta para contar propiedades
app.post('/contar', contarController.contarPropiedades);

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ 
      error: 'JSON mal estructurado. Verifica la sintaxis del objeto enviado.' 
    });
  }
  next();
});

// Se realizaron las pruebas en POSTMAN para verificar el funcionamiento de la ruta

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📡 Ruta disponible: POST /contar`);
});

module.exports = app;