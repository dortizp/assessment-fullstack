export interface Volumen {
  id: string;
  name: string;
  volumenKg: number;
}

export interface CostoIndirecto {
  id: string;
  costo: number;
  moneda: string;
  volumen: Volumen;
}

export interface Operacion {
  id: string;
  name: string;
  costos: CostoIndirecto[];
}

export interface Planta {
  id: string;
  name: string;
  operaciones: Operacion[];
}

export interface GetPlantasResponse {
  costosPorPlanta: Planta;
}
