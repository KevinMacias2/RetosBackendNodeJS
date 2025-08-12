import sequelize from "../config/database.js";
import Autor from "./Autor.js";
import Libro from "./Libro.js";
import Reseña from "./Reseña.js";

// 1. Relación Autor - Libro (Uno a Muchos)
// Un autor puede tener muchos libros.
Autor.hasMany(Libro, {
  foreignKey: "autorId", // Clave foránea en el modelo Libro
  as: "libros", // Alias para la relación
});

// Un libro pertenece a un autor.
Libro.belongsTo(Autor, {
  foreignKey: "autorId",
  as: "autor",
});

// 2. Relación Libro - Reseña (Uno a Muchos)
// Un libro puede tener muchas reseñas.
Libro.hasMany(Reseña, {
  foreignKey: "libroId",
  as: "reseñas",
});

// Una reseña pertenece a un libro.
Reseña.belongsTo(Libro, {
  foreignKey: "libroId",
  as: "libro",
});

export { sequelize, Autor, Libro, Reseña };