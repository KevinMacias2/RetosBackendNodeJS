import mongoose from 'mongoose';
import 'dotenv/config';

const connectDB = async () => {
  try {
    // Opciones de configuración para evitar warnings de Mongoose
    const mongooseOptions = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    };
    
    await mongoose.connect(process.env.MONGO_URI, mongooseOptions);
    console.log('✅ MongoDB conectado exitosamente.');
  } catch (error) {
    console.error('❌ Error al conectar con MongoDB:', error.message);
    // Termina el proceso de Node.js si no se puede conectar a la BD
    process.exit(1);
  }
};

export default connectDB;