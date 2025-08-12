import Reseña from '../models/Reseña.js';

// POST /reseñas - Crear una nueva reseña
export const crearReseña = async (req, res) => {
  try {
    const nuevaReseña = await Reseña.create(req.body);
    res.status(201).json({ message: "Reseña creada", reseña: nuevaReseña });
  } catch (error) {
    res.status(400).json({ error: 'Error al crear la reseña', details: error.message });
  }
};