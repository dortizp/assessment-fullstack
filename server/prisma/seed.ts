import 'dotenv/config';
import pkg from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const { PrismaClient } = pkg;

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Iniciando seed...');

  // 1) Crear planta
  const planta = await prisma.planta.upsert({
    where: { id: 1 },
    update: {},
    create: { name: "Perú (Planta)" }
  });

  console.log('✅ Planta creada:', planta.name);

  // 2) Crear volumenes base
  const volumenes = [
    { volumenKg: 300, name: "300 kg" },
    { volumenKg: 500, name: "500 kg" },
    { volumenKg: 1000, name: "1 T" },
    { volumenKg: 3000, name: "3 T" },
    { volumenKg: 5000, name: "5 T" },
    { volumenKg: 10000, name: "10 T" },
    { volumenKg: 20000, name: "20 T" },
    { volumenKg: 30000, name: "30 T" },
  ];

  for (const data of volumenes) {
    await prisma.volumen.upsert({
      where: { volumenKg: data.volumenKg },
      update: {},
      create: data,
    });
  }

  console.log('✅ Volúmenes creados:', volumenes.length);

  // 3) Crear operaciones
  const operaciones = ["Impresión", "Laminado", "Embolsado"];

  for (const name of operaciones) {
    await prisma.operacion.upsert({
      where: { name_plantaId: { name, plantaId: planta.id } },
      update: {},
      create: { name, plantaId: planta.id },
    });
  }

  console.log('✅ Operaciones creadas:', operaciones.length);

  // 4) Crear costos indirectos
  const tablaCostos: Record<string, number[]> = {
    "Impresión": [0.015, 0.015, 10, 10, 8, 7, 5, 4.8],
    "Laminado": [15, 15, 15, 10, 10, 8, 7, 5],
    "Embolsado": [15, 15, 15, 10, 10, 8, 7, 5],
  };

  let costosCreados = 0;

  for (const [operacionName, costos] of Object.entries(tablaCostos)) {
    const operacion = await prisma.operacion.findUnique({
      where: { name_plantaId: { name: operacionName, plantaId: planta.id } }
    });

    if (!operacion) {
      console.warn(`⚠️  Operación "${operacionName}" no encontrada`);
      continue;
    }

    const volumenesDB = await prisma.volumen.findMany({ 
      orderBy: { volumenKg: "asc" } 
    });

    for (let i = 0; i < costos.length; i++) {
      await prisma.costoIndirecto.upsert({
        where: {
          operacionId_volumenId: {
            operacionId: operacion.id,
            volumenId: volumenesDB[i].id
          }
        },
        update: { costo: costos[i] },
        create: {
          operacionId: operacion.id,
          volumenId: volumenesDB[i].id,
          costo: costos[i],
          moneda: "PEN"
        }
      });
      costosCreados++;
    }
  }

  console.log('✅ Costos indirectos creados:', costosCreados);
  console.log('🎉 Seed completado exitosamente!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (error) => {
    console.error('❌ Error en seed:', error);
    await prisma.$disconnect();
    process.exit(1);
  });