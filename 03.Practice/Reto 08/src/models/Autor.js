import mongoose from 'mongoose';

const autorSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre del autor es obligatorio.'],
    trim: true,
  },
  nacionalidad: {
    type: String,
    required: [true, 'La nacionalidad es obligatoria.'],
    trim: true,
  },
  fechaNacimiento: {
    type: Date,
  },
}, { timestamps: true, versionKey: false });

const Autor = mongoose.model('Autor', autorSchema);
export default Autor;