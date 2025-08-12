import jwt from "jsonwebtoken";
import fs from "fs/promises";
import path from "path";

// Función para leer usuarios del archivo JSON
const leerUsuarios = async () => {
  try {
    const rutaUsuarios = path.join(process.cwd(), "data", "usuarios.json");
    const data = await fs.readFile(rutaUsuarios, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error leyendo usuarios:", error);
    return [];
  }
};

export const login = async (req, res) => {
  try {
    const { correo, contraseña } = req.body;

    // Validar que se enviaron los campos requeridos
    if (!correo || !contraseña) {
      return res.status(400).json({
        success: false,
        error: "Correo y contraseña son requeridos",
        details: {
          correo: correo ? "Correcto" : " Faltante",
          contraseña: contraseña ? "Corrento" : "❌ Faltante"
        }
      });
    }

    if (!correo.includes("@") || !correo.includes(".")) {
      return res.status(400).json({
        success: false,
        error: "Formato de correo inválido"
      });
    }

    const usuarios = await leerUsuarios();

    if (usuarios.length === 0) {
      return res.status(500).json({
        success: false,
        error: "Error cargando usuarios del sistema"
      });
    }

    const usuario = usuarios.find(
      (u) => u.correo === correo && u.contraseña === contraseña
    );

    if (!usuario) {
      return res.status(401).json({
        success: false,
        error: "Credenciales inválidas",
        message: "Correo o contraseña incorrectos"
      });
    }
    const payload = {
      id: usuario.id,
      correo: usuario.correo,
      nombre: usuario.nombre,
      rol: usuario.rol,
      iat: Math.floor(Date.now() / 1000) // issued at
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "24h",
    });
    console.log(`Login exitoso para ${usuario.correo} - ${new Date().toISOString()}`);

    // Respuesta exitosa
    res.json({
      success: true,
      message: "Login exitoso",
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol,
      },
      tokenInfo: {
        expiresIn: process.env.JWT_EXPIRES_IN || "24h",
        type: "Bearer"
      }
    });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({
      success: false,
      error: "Error interno del servidor",
      message: "Por favor intenta de nuevo más tarde"
    });
  }
};