import express from 'express';
import librosRoutes from './librosRoutes.js';
import autoresRoutes from './autoresRoutes.js';
import reseñasRoutes from './reseñasRoutes.js';

const router = express.Router();

// Asignar las rutas a sus respectivos prefijos
router.use('/libros', librosRoutes);
router.use('/autores', autoresRoutes);
router.use('/reseñas', reseñasRoutes);

export default router;