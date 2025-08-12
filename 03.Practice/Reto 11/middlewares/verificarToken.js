import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  try {
    // Obtener token del header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        error: "Token no proporcionado",
        message: "Se requiere header Authorization: Bearer <token>"
      });
    }
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        error: "Formato de token inválido",
        message: "El header debe ser: Authorization: Bearer <token>"
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        error: "Token no encontrado",
        message: "No se encontró token después de 'Bearer'"
      });
    }

    // Verificar y decodificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Verificar que el token tenga los campos necesarios
    if (!decoded.id || !decoded.correo) {
      return res.status(403).json({
        success: false,
        error: "Token inválido",
        message: "El token no contiene información válida del usuario"
      });
    }

    // Agregar información del usuario al request
    req.usuario = decoded;
    
    // Log de acceso exitoso (para debugging)
    console.log(`🔓 Acceso autorizado para ${decoded.correo} - ${new Date().toISOString()}`);
    
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        error: "Token expirado",
        message: "El token ha expirado. Por favor, inicia sesión nuevamente",
        expiredAt: error.expiredAt
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(403).json({
        success: false,
        error: "Token inválido",
        message: "El token proporcionado no es válido"
      });
    }

    if (error.name === "NotBeforeError") {
      return res.status(403).json({
        success: false,
        error: "Token no activo",
        message: "El token aún no es válido"
      });
    }

    console.error("Error verificando token:", error);
    return res.status(500).json({
      success: false,
      error: "Error verificando token",
      message: "Error interno del servidor"
    });
  }
};

// Middleware adicional para verificar roles específicos
export const verificarRol = (rolesPermitidos) => {
  return (req, res, next) => {
    const { rol } = req.usuario;
    
    if (!rolesPermitidos.includes(rol)) {
      return res.status(403).json({
        success: false,
        error: "Acceso denegado",
        message: `Se requiere uno de estos roles: ${rolesPermitidos.join(", ")}`,
        userRole: rol
      });
    }
    
    next();
  };
};