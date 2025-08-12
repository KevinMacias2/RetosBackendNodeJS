import express from "express";
import { body, validationResult } from "express-validator";

const app = express();
const PORT = 3000;

app.use(express.json());

// Base de datos en memoria
const usuariosRegistrados = [];

// Middleware de validación
const validarCampos = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((error) => ({
      field: error.path,
      message: error.msg
    }));

    return res.status(400).json({
      success: false,
      errors: formattedErrors
    });
  }
  
  next();
};

// Validaciones para el registro
const validacionesRegistro = [
  body("nombre")
    .trim()
    .notEmpty()
    .withMessage("El nombre es obligatorio")
    .isLength({ min: 3 })
    .withMessage("El nombre debe tener al menos 3 caracteres")
    .matches(/^[a-zA-ZÀ-ÿ\s]+$/)
    .withMessage("El nombre solo puede contener letras y espacios"),

  body("correo")
    .trim()
    .notEmpty()
    .withMessage("El correo es obligatorio")
    .isEmail()
    .withMessage("Debe ser un correo válido")
    .normalizeEmail(),

  body("edad")
    .notEmpty()
    .withMessage("La edad es obligatoria")
    .isInt({ min: 18, max: 99 })
    .withMessage("La edad debe ser un número entre 18 y 99"),

  body("contraseña")
    .notEmpty()
    .withMessage("La contraseña es obligatoria")
    .isLength({ min: 6 })
    .withMessage("La contraseña debe tener al menos 6 caracteres")
];

// Ruta de inicio
app.get("/", (req, res) => {
  res.json({ 
    message: "Servidor de registro funcionando",
    endpoints: {
      registro: "POST /api/registro"
    }
  });
});

app.post("/api/registro", validacionesRegistro, validarCampos, (req, res) => {
  try {
    const { nombre, correo, edad, contraseña } = req.body;

    // Verificar si el correo ya existe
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

    // Crear nuevo usuario
    const nuevoUsuario = {
      id: usuariosRegistrados.length + 1,
      nombre,
      correo,
      edad: parseInt(edad),
      fechaRegistro: new Date().toISOString()
    };

    // Guardar usuario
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
});

app.get("/api/usuarios", (req, res) => {
  res.json({
    totalUsuarios: usuariosRegistrados.length,
    usuarios: usuariosRegistrados.map(({ contraseña, ...usuario }) => usuario)
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`📋 Endpoint de registro: http://localhost:${PORT}/api/registro`);
});