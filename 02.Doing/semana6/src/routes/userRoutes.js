import express from 'express';
import {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  obtenerUsuarioPorId
} from '../controllers/userController.js';

const router = express.Router();

// http://localhost:3000/task?completada=true&titulo=Nueva Tarea

// Obtener todas las tareas
router.get('/user', obtenerUsuarios);
// Obtener una tarea por ID
router.get('/user/:id', obtenerUsuarioPorId);
// Crear una nueva tarea
router.post('/user', crearUsuario);
// Actualizar una tarea existente
router.put('/user/:id', actualizarUsuario);
// Eliminar una tarea existente
router.delete('/user/:id', eliminarUsuario);

export default router;