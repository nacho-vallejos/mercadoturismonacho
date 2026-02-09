require("dotenv").config();
const { sequelize } = require("./src/config/database");

// Importar todos los modelos para que Sequelize los registre
require("./src/models/User.model");
require("./src/models/Alojamiento.model");
require("./src/models/Auto.model");
require("./src/models/Circuito.model");
require("./src/models/Cliente.model");
require("./src/models/Crucero.model");
require("./src/models/Cupo.model");
require("./src/models/CupoMercado.model");
require("./src/models/Excursion.model");
require("./src/models/FacturacionAnotador.model");
require("./src/models/Paquete.model");
require("./src/models/Reserva.model");
require("./src/models/ReservaAnotador.model");
require("./src/models/SalidaGrupal.model");
require("./src/models/Seguro.model");
require("./src/models/Transfer.model");
require("./src/models/Tren.model");
require("./src/models/ClickStats.model");
require("./src/models/ClickTracking.model");
require("./src/models/ActivityLog.model");

async function syncDatabase() {
  try {
    console.log("🗄️  Sincronizando base de datos...");
    
    await sequelize.authenticate();
    console.log("✅ Conexión establecida");
    
    // Sincronizar todos los modelos (crear tablas si no existen)
    // alter: true actualiza las tablas existentes sin borrar datos
    await sequelize.sync({ alter: true });
    
    console.log("✅ Base de datos sincronizada correctamente");
    console.log("\nTablas creadas/actualizadas:");
    
    const tables = await sequelize.getQueryInterface().showAllTables();
    tables.forEach(table => console.log(`   - ${table}`));
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error sincronizando base de datos:");
    console.error(error);
    process.exit(1);
  }
}

syncDatabase();
