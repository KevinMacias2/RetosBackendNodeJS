import express from "express";
import { body } from "express-validator";
import { registrarUsuario } from "../controllers/registroController.js";
import { validarCampos } from "../middlewares/validarCampos.js";

const router = express.Router();

// Validacion para el registro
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

const validacionesExtras = [
  // Contraseña más robusta
  body("contraseña")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage("La contraseña debe contener al menos una mayúscula, una minúscula y un número")
];

router.post("/registro", validacionesRegistro, validarCampos, registrarUsuario);

export default router;