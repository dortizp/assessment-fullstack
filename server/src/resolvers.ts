import { prisma } from "./prisma";

export const resolvers = {
  Query: {
    plantas: () => prisma.planta.findMany(),
    costosPorPlanta: (_: any, args: { name: string }) => {
      return prisma.planta.findFirst({
        where: { name: args.name },
        include: {
          operaciones: {
            include: {
              costos: {
                include: { volumen: true },
              },
            },
          },
        },
      });
    },
  },

  Mutation: {
    addPlanta: (_: any, args: { name: string }) =>
      prisma.planta.create({ data: { name: args.name } }),

    addOperacion: async (_: any, args: { name: string; plantaId: string }) => {
      const existing = await prisma.operacion.findFirst({
        where: { name: args.name, plantaId: Number(args.plantaId) },
      });

      if (existing) return existing;

      return prisma.operacion.create({
        data: { name: args.name, plantaId: Number(args.plantaId) },
      });
    },

    upsertCosto: async (
      _: any,
      args: {
        operacionId: string;
        volumenId: string;
        costo: number;
        moneda?: string;
      }
    ) => {
      return prisma.costoIndirecto.upsert({
        where: {
          operacionId_volumenId: {
            // tu @@unique([operacionId, volumenId])
            operacionId: Number(args.operacionId),
            volumenId: Number(args.volumenId),
          },
        },
        update: {
          costo: args.costo,
          moneda: args.moneda ?? "USD",
        },
        create: {
          operacionId: Number(args.operacionId),
          volumenId: Number(args.volumenId),
          costo: args.costo,
          moneda: args.moneda ?? "USD",
        },
        include: { volumen: true, operacion: true },
      });
    },
  },
};
