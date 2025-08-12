import { Libro, Autor, Reseña } from '../models/index.js';

// GET /libros - Listar todos los libros con su autor
export const obtenerLibros = async (req, res) => {
  try {
    const libros = await Libro.findAll({
      include: {
        model: Autor,
        as: 'autor', 
        attributes: ['nombre', 'nacionalidad'] 
      }
    });
    res.json(libros);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los libros', error: error.message });
  }
};

export const obtenerLibroPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const libro = await Libro.findByPk(id, {
      include: [
        {
          model: Autor,
          as: 'autor',
          attributes: ['nombre', 'nacionalidad']
        },
        {
          model: Reseña,
          as: 'reseñas',
          attributes: { exclude: ['libroId'] }
        }
      ]
    });

    if (!libro) {
      return res.status(404).json({ message: 'Libro no encontrado' });
    }
    res.json(libro);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el libro', error: error.message });
  }
};

export const crearLibro = async (req, res) => {
  try {
    const { titulo, año, genero, autorId } = req.body;

    const autor = await Autor.findByPk(autorId);
    if (!autor) {
      return res.status(400).json({ message: `El autor con ID ${autorId} no existe.` });
    }

    const nuevoLibro = await Libro.create({ titulo, año, genero, autorId });
    res.status(201).json(nuevoLibro);
  } catch (error) {

    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: error.errors[0].message });
    }
    res.status(500).json({ message: 'Error al crear el libro', error: error.message });
  }
};

export const actualizarLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, año, genero, autorId } = req.body;

    const libro = await Libro.findByPk(id);
    if (!libro) {
      return res.status(404).json({ message: 'Libro no encontrado' });
    }

    if (autorId) {
      const autor = await Autor.findByPk(autorId);
      if (!autor) {
        return res.status(400).json({ message: `El autor con ID ${autorId} no existe.` });
      }
    }
    
    libro.titulo = titulo || libro.titulo;
    libro.año = año || libro.año;
    libro.genero = genero || libro.genero;
    libro.autorId = autorId || libro.autorId;

    await libro.save();
    res.json(libro);

  } catch (error) {
     if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: error.errors[0].message });
    }
    res.status(500).json({ message: 'Error al actualizar el libro', error: error.message });
  }
};

export const eliminarLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const libro = await Libro.findByPk(id);

    if (!libro) {
      return res.status(404).json({ message: 'Libro no encontrado' });
    }

    await libro.destroy();
    res.status(204).send();
    
  } catch (error) {
    if (error.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(400).json({ message: 'No se puede eliminar el libro porque tiene reseñas asociadas.' });
    }
    res.status(500).json({ message: 'Error al eliminar el libro', error: error.message });
  }
};