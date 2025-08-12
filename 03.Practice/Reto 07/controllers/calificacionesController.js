const estudiantes = require('../data/estudiantes');
const cursos = require('../data/cursos');
const calificaciones = require('../data/calificaciones');

const obtenerCalificaciones = (req, res) => {
  try {
  
    const calificacionesExtendidas = calificaciones.map((calificacion) => {

      const estudiante = estudiantes.find((e) => e.id === calificacion.estudianteId);
      
      const curso = cursos.find((c) => c.id === calificacion.cursoId);
      
      if (!estudiante || !curso) {
        throw new Error(`Datos incompletos para la calificación ID: ${calificacion.id}`);
      }
      
      return {
        nombre: estudiante.nombre,
        curso: curso.nombre,
        calificacion: calificacion.calificacion
      };
    });
    
    res.json(calificacionesExtendidas);
    
  } catch (error) {
    console.error('Error al obtener calificaciones:', error.message);
    res.status(500).json({ 
      error: 'Error interno del servidor',
      details: error.message 
    });
  }
};

module.exports = {
  obtenerCalificaciones
};
