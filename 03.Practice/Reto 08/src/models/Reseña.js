import mongoose from 'mongoose';

const reseñaSchema = new mongoose.Schema({
  comentario: {
    type: String,
    required: [true, 'El comentario no puede estar vacío.'],
    trim: true,
  },
  puntuacion: {
    type: Number,
    required: [true, 'La puntuación es obligatoria.'],
    min: [1, 'La puntuación mínima es 1.'],
    max: [5, 'La puntuación máxima es 5.'],
  },
  fecha: {
    type: Date,
    default: Date.now,
  },
  libro: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Libro', // Referencia al modelo Libro
    required: true,
  },
}, { timestamps: true, versionKey: false });

const Reseña = mongoose.model('Reseña', reseñaSchema);
export default Reseña;