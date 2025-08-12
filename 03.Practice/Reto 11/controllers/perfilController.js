export const obtenerPerfil = (req, res) => {
  try {
    const usuario = req.usuario;

    // Calcular tiempo desde que se generó el token
    const tiempoToken = usuario.iat ? new Date(usuario.iat * 1000) : null;
    const ahora = new Date();
    const tiempoSesion = tiempoToken ? 
      Math.floor((ahora - tiempoToken) / 1000 / 60) : null; 

    res.json({
      success: true,
      message: "Perfil obtenido exitosamente",
      data: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol,
        
        sesion: {
          inicioSesion: tiempoToken?.toISOString(),
          tiempoConectado: tiempoSesion ? `${tiempoSesion} minutos` : "No disponible",
          ultimoAcceso: ahora.toISOString(),
          ip: req.ip || req.connection.remoteAddress,
          userAgent: req.headers['user-agent']
        },
        
        configuracion: {
          notificaciones: true,
          tema: "claro",
          idioma: "es-MX"
        },
        
        // Estadísticas del usuario
        estadisticas: {
          totalAccesos: Math.floor(Math.random() * 100) + 1, 
          ultimaActualizacion: ahora.toISOString(),
          estado: "activo"
        }
      },
      
      // Meta información
      meta: {
        timestamp: ahora.toISOString(),
        version: "1.0.0",
        servidor: process.env.NODE_ENV || "development"
      }
    });
  } catch (error) {
    console.error("Error obteniendo perfil:", error);
    res.status(500).json({
      success: false,
      error: "Error interno del servidor",
      message: "No se pudo obtener la información del perfil"
    });
  }
};