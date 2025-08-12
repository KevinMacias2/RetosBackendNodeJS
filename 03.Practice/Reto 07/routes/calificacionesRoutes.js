const express = require('express');
const { obtenerCalificaciones } = require('../controllers/calificacionesController');

const router = express.Router();

router.get('/', obtenerCalificaciones);

module.exports = router;