import mongoose from 'mongoose';

const libroSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título es obligatorio.'],
    unique: true,
    trim: true,
  },
  año: {
    type: Number,
    required: [true, 'El año de publicación es obligatorio.'],
  },
  genero: {
    type: String,
    required: [true, 'El género es obligatorio.'],
    trim: true,
  },
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Autor', // Referencia al modelo Autor
    required: [true, 'El autor es obligatorio.'],
  },
}, { 
  timestamps: true,
  versionKey: false,
  // Habilitamos los virtuals para que se muestren en las respuestas JSON
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Propiedad virtual para popular las reseñas del libro
libroSchema.virtual('reseñas', {
  ref: 'Reseña',
  localField: '_id',
  foreignField: 'libro',
  justOne: false,
});

const Libro = mongoose.model('Libro', libroSchema);
export default Libro;