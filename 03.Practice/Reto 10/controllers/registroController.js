// Simulamos una base de datos en memoria para usuarios registrados
const usuariosRegistrados = [];

export const registrarUsuario = (req, res) => {
  try {
    const { nombre, correo, edad, contraseña } = req.body;

    // Verificacion del correo
    const usuarioExistente = usuariosRegistrados.find(
      usuario => usuario.correo === correo
    );

    if (usuarioExistente) {
      return res.status(409).json({
        success: false,
        errors: [
          {
            field: "correo",
            message: "Este correo ya está registrado"
          }
        ]
      });
    }
    const nuevoUsuario = {
      id: usuariosRegistrados.length + 1,
      nombre,
      correo,
      edad: parseInt(edad),
      fechaRegistro: new Date().toISOString()
    };

    usuariosRegistrados.push({
      ...nuevoUsuario,
      contraseña 
    });

    // Log para desarrollo
    console.log(`Usuario registrado: ${nombre} - ${correo}`);
    console.log(`Total usuarios registrados: ${usuariosRegistrados.length}`);

    // Respuesta exitosa 
    res.status(201).json({
      success: true,
      mensaje: "Usuario registrado con éxito",
      data: {
        nombre: nuevoUsuario.nombre,
        correo: nuevoUsuario.correo,
        edad: nuevoUsuario.edad
      }
    });

  } catch (error) {
    console.error("Error en registrarUsuario:", error);
    res.status(500).json({
      success: false,
      error: "Error al registrar usuario"
    });
  }
};

export const obtenerEstadisticas = (req, res) => {
  res.json({
    totalUsuarios: usuariosRegistrados.length,
    usuarios: usuariosRegistrados.map(({ contraseña, ...usuario }) => usuario) // Excluir contraseñas
  });
};