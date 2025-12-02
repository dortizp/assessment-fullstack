-- CreateTable
CREATE TABLE "Planta" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Planta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Operacion" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "plantaId" INTEGER NOT NULL,

    CONSTRAINT "Operacion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Volumen" (
    "id" SERIAL NOT NULL,
    "volumenKg" INTEGER NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Volumen_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CostoIndirecto" (
    "id" SERIAL NOT NULL,
    "operacionId" INTEGER NOT NULL,
    "volumenId" INTEGER NOT NULL,
    "costo" DECIMAL(10,4) NOT NULL,
    "moneda" TEXT NOT NULL DEFAULT 'PEN',

    CONSTRAINT "CostoIndirecto_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Volumen_volumenKg_key" ON "Volumen"("volumenKg");

-- CreateIndex
CREATE UNIQUE INDEX "Volumen_name_key" ON "Volumen"("name");

-- CreateIndex
CREATE UNIQUE INDEX "CostoIndirecto_operacionId_volumenId_key" ON "CostoIndirecto"("operacionId", "volumenId");

-- AddForeignKey
ALTER TABLE "Operacion" ADD CONSTRAINT "Operacion_plantaId_fkey" FOREIGN KEY ("plantaId") REFERENCES "Planta"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CostoIndirecto" ADD CONSTRAINT "CostoIndirecto_operacionId_fkey" FOREIGN KEY ("operacionId") REFERENCES "Operacion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CostoIndirecto" ADD CONSTRAINT "CostoIndirecto_volumenId_fkey" FOREIGN KEY ("volumenId") REFERENCES "Volumen"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
