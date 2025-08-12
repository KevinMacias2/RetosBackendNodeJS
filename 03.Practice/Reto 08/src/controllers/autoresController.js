import Autor from '../models/Autor.js';

// POST /autores - Crear un nuevo autor
export const crearAutor = async (req, res) => {
  try {
    const nuevoAutor = await Autor.create(req.body);
    res.status(201).json({ message: "Autor creado", autor: nuevoAutor });
  } catch (error) {
    res.status(400).json({ error: 'Error al crear el autor', details: error.message });
  }
};

// GET /autores - Obtener todos los autores
export const obtenerAutores = async (req, res) => {
    try {
      const autores = await Autor.find();
      res.status(200).json(autores);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener los autores' });
    }
  };