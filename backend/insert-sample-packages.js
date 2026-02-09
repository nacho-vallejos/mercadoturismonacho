require("dotenv").config();
const { sequelize } = require("./src/config/database");
const Paquete = require("./src/models/Paquete.model");
const User = require("./src/models/User.model");

async function insertSamplePackages() {
  try {
    console.log("📦 Insertando paquetes destacados...\n");

    // Crear o obtener un usuario (agencia)
    let user = await User.findOne({ where: { email: "agencia@example.com" } });
    
    if (!user) {
      user = await User.create({
        nombre: "Agencia Turismo Argentina",
        email: "agencia@example.com",
        password: "hashedpassword123",
        role: "agencia",
        empresaNombre: "Agencia Turismo Argentina",
        razonSocial: "Agencia Turismo Argentina S.A.",
        activo: true,
      });
      console.log("✅ Usuario (agencia) creado");
    }

    // Paquetes destacados con imágenes
    const paquetes = [
      {
        nombre: "Mendoza - Valle del Vino",
        descripcion: "Disfruta de los mejores viñedos de Argentina con degustaciones exclusivas y tours por las bodegas más reconocidas.",
        destino: "Mendoza, Argentina",
        duracion: 5,
        noches: 4,
        precio: 320000,
        cupoMaximo: 20,
        cupoDisponible: 15,
        fechaInicio: new Date("2026-03-15"),
        fechaFin: new Date("2026-03-19"),
        imagenes: JSON.stringify([
          {
            url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
            titulo: "Viñedos de Mendoza"
          }
        ]),
        incluye: JSON.stringify([
          "Alojamiento 4 noches",
          "Tours en viñedos",
          "Degustaciones",
          "Transporte incluido",
          "Comidas diarias"
        ]),
        vendedorId: user.id,
        published_by_user_id: user.id,
        activo: true,
        destacado: true,
      },
      {
        nombre: "Ushuaia - Fin del Mundo",
        descripcion: "La ciudad más austral del planeta te espera. Experimenta la magia de la Tierra del Fuego con paisajes únicos y aventuras extremas.",
        destino: "Ushuaia, Tierra del Fuego",
        duracion: 6,
        noches: 5,
        precio: 680000,
        cupoMaximo: 15,
        cupoDisponible: 10,
        fechaInicio: new Date("2026-02-20"),
        fechaFin: new Date("2026-02-25"),
        imagenes: JSON.stringify([
          {
            url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
            titulo: "Ushuaia al atardecer"
          }
        ]),
        incluye: JSON.stringify([
          "Alojamiento 5 noches",
          "Tour Tierra del Fuego",
          "Crucero Canal Beagle",
          "Senderismo",
          "Comidas típicas"
        ]),
        vendedorId: user.id,
        published_by_user_id: user.id,
        activo: true,
        destacado: true,
      },
      {
        nombre: "Salta y sus valles",
        descripcion: "Explora la belleza colonial de Salta y los coloridos paisajes de los valles circundantes. Cultura, historia y naturaleza combinadas.",
        destino: "Salta, Argentina",
        duracion: 4,
        noches: 3,
        precio: 390000,
        cupoMaximo: 25,
        cupoDisponible: 18,
        fechaInicio: new Date("2026-04-01"),
        fechaFin: new Date("2026-04-04"),
        imagenes: JSON.stringify([
          {
            url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
            titulo: "Valles de Salta"
          }
        ]),
        incluye: JSON.stringify([
          "Alojamiento 3 noches",
          "Tours en valles",
          "Visitas a pueblos típicos",
          "Gastronomía local",
          "Transporte"
        ]),
        vendedorId: user.id,
        published_by_user_id: user.id,
        activo: true,
        destacado: true,
      },
      {
        nombre: "Península Valdés",
        descripcion: "Avistamiento de ballenas, lobos marinos y pingüinos. Una experiencia única de vida silvestre en la patagonia argentina.",
        destino: "Chubut, Argentina",
        duracion: 7,
        noches: 6,
        precio: 520000,
        cupoMaximo: 20,
        cupoDisponible: 12,
        fechaInicio: new Date("2026-05-10"),
        fechaFin: new Date("2026-05-16"),
        imagenes: JSON.stringify([
          {
            url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop",
            titulo: "Fauna de Península Valdés"
          }
        ]),
        incluye: JSON.stringify([
          "Alojamiento 6 noches",
          "Tours de avistamiento",
          "Excursiones en lancha",
          "Comidas locales",
          "Guías especializados"
        ]),
        vendedorId: user.id,
        published_by_user_id: user.id,
        activo: true,
        destacado: true,
      },
    ];

    // Insertar paquetes
    for (const paquete of paquetes) {
      await Paquete.create(paquete);
      console.log(`✅ Paquete creado: ${paquete.nombre}`);
    }

    console.log("\n✨ Todos los paquetes se insertaron correctamente");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error insertando paquetes:", error.message);
    console.error(error);
    process.exit(1);
  }
}

insertSamplePackages();
