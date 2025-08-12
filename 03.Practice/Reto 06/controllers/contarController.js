const contarPropiedades = (req, res) => {
  try {
    const objeto = req.body;
    
    if (!objeto || typeof objeto !== "object" || Array.isArray(objeto)) {
      return res.status(400).json({ 
        error: "Se esperaba un objeto válido. No se aceptan arrays, null o tipos primitivos." 
      });
    }

    const cantidad = Object.keys(objeto).length;
    
    const detallado = req.query.detallado === 'true';
    
    let respuesta = {
      propiedades: cantidad
    };
    
    if (detallado) {
      respuesta.detalles = Object.keys(objeto);
    }
    
    res.status(200).json(respuesta);
    
  } catch (error) {
    console.error('Error en contarPropiedades:', error);
    res.status(500).json({ 
      error: "Error interno del servidor" 
    });
  }
};

module.exports = {
  contarPropiedades
};