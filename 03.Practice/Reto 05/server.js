import express from "express";
import {
  separarParesImpares,
  validarNumeros,
} from "./utils/separarParesImpares.js";

const app = express();
const PORT = 3000;

app.get("/filtrar", (req, res) => {
  // Validar que el parámetro existe
  const { numeros, only, unique } = req.query;
  
  if (!numeros) {
    return res.status(400).json({
      error: "El parámetro 'numeros' es requerido",
      ejemplo: "?numeros=1,2,3,4,5"
    });
  }
  
  // Convertir string a array
  let numerosArray = numeros.split(',').map(num => num.trim());
  
  // Validar que todos sean números
  if (!validarNumeros(numerosArray)) {
    return res.status(400).json({
      error: "Todos los valores deben ser números válidos",
      ejemplo: "?numeros=1,2,3,4,5"
    });
  }
  
  // Convertir a números
  numerosArray = numerosArray.map(num => parseFloat(num));
  
  // Eliminar duplicados si se solicita
  if (unique === 'true') {
    numerosArray = [...new Set(numerosArray)];
  }
  
  // Separar pares e impares
  const resultado = separarParesImpares(numerosArray);
  
  const respuesta = {
    original: numerosArray,
    ...resultado
  };
  
  // Filtro 
  if (only === 'pares') {
    delete respuesta.impares;
  } else if (only === 'impares') {
    delete respuesta.pares;
  }
  
  res.json(respuesta);
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});