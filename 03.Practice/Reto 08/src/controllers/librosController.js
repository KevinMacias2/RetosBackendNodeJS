import Libro from '../models/Libro.js';
import mongoose from 'mongoose';

// GET /libros - Listar todos los libros con su autor
export const obtenerLibros = async (req, res) => {
  try {
    const libros = await Libro.find().populate('autor');
    res.status(200).json(libros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los libros', details: error.message });
  }
};

// GET /libros/:id - Obtener un libro con autor y reseñas
export const obtenerLibroPorId = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID de libro no válido.' });
  }

  try {
    const libro = await Libro.findById(id).populate('autor').populate('reseñas');
    
    if (!libro) {
      return res.status(404).json({ error: 'Libro no encontrado.' });
    }
    
    res.status(200).json(libro);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el libro', details: error.message });
  }
};

// POST /libros - Crear un nuevo libro
export const crearLibro = async (req, res) => {
  const { titulo, año, genero, autor } = req.body;
  
  if (!titulo || !año || !genero || !autor) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }
  
  try {
    const nuevoLibro = new Libro({ titulo, año, genero, autor });
    await nuevoLibro.save();
    res.status(201).json({ message: 'Libro creado exitosamente', libro: nuevoLibro });
  } catch (error) {
    // Manejo de error para título duplicado
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Ya existe un libro con ese título.' });
    }
    res.status(500).json({ error: 'Error al crear el libro', details: error.message });
  }
};

// PUT /libros/:id - Actualizar un libro
export const actualizarLibro = async (req, res) => {
  const { id } = req.params;
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID de libro no válido.' });
  }
  
  try {
    const libroActualizado = await Libro.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    
    if (!libroActualizado) {
      return res.status(404).json({ error: 'Libro no encontrado para actualizar.' });
    }
    
    res.status(200).json({ message: 'Libro actualizado', libro: libroActualizado });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el libro', details: error.message });
  }
};

// DELETE /libros/:id - Eliminar un libro
export const eliminarLibro = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID de libro no válido.' });
  }

  try {
    const libroEliminado = await Libro.findByIdAndDelete(id);

    if (!libroEliminado) {
      return res.status(404).json({ error: 'Libro no encontrado para eliminar.' });
    }
    
    // Opcional: Eliminar reseñas asociadas si se borra el libro
    // await Reseña.deleteMany({ libro: id });

    res.status(200).json({ message: 'Libro eliminado exitosamente.' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el libro', details: error.message });
  }
};