const express = require('express');
const calificacionesRoutes = require('./calificacionesRoutes');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    message: 'Bienvenido a la API de Calificaciones',
    endpoints: {
      calificaciones: '/calificaciones'
    }
  });
});


router.use('/calificaciones', calificacionesRoutes);

module.exports = router;