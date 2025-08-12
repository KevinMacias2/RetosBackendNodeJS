import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Reseña = sequelize.define('Reseña', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  comentario: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  puntuacion: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: {
        args: [1],
        msg: 'La puntuación debe ser como mínimo 1.'
      },
      max: {
        args: [5],
        msg: 'La puntuación debe ser como máximo 5.'
      }
    }
  },
  fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  // La FK libroId se añade automáticamente por la asociación
}, {
  timestamps: false
});

export default Reseña;