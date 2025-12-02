/*
  Warnings:

  - A unique constraint covering the columns `[name,plantaId]` on the table `Operacion` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Operacion_name_plantaId_key" ON "Operacion"("name", "plantaId");
