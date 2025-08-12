import express from 'express';
import { crearReseña } from '../controllers/reseñasController.js';
const router = express.Router();
router.post('/', crearReseña);
export default router;