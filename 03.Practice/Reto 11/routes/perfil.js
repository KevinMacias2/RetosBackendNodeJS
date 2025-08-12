import express from "express";
import { obtenerPerfil } from "../controllers/perfilController.js";
import { verificarToken, verificarRol } from "../middlewares/verificarToken.js";

const router = express.Router();
router.get("/perfil", verificarToken, obtenerPerfil);

// Ruta para administradores 
router.get("/admin", verificarToken, verificarRol(["admin"]), (req, res) => {
  res.json({
    success: true,
    message: "🔑 Panel de administrador",
    data: {
      usuario: req.usuario,
      permisos: ["crear", "editar", "eliminar", "ver_todo"],
      estadisticas: {
        usuariosRegistrados: 2,
        loginsDiarios: 5,
        ultimaActividad: new Date().toISOString()
      }
    }
  });
});

export default router;