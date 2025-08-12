import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Crear una instancia de Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    logging: false, // Desactiva los logs de SQL en la consola
  }
);

// Función para conectar a la base de datos
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión a MySQL establecida correctamente.");
    // Sincroniza los modelos con la base de datos (crea las tablas si no existen)
    await sequelize.sync({ alter: true }); // 'alter: true' puede modificar tablas existentes para que coincidan con el modelo
    console.log("📖 Modelos sincronizados con la base de datos.");
  } catch (error) {
    console.error("❌ Error al conectar o sincronizar con la base de datos:", error.message);
    process.exit(1); // Detiene la aplicación si no se puede conectar a la BD
  }
};

export default sequelize;