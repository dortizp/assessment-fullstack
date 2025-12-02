import type { Planta } from "../graphql/types";

export function transformData(planta: Planta) {
  const volumenSet = new Set<string>();

  planta.operaciones.forEach(op =>
    op.costos.forEach(c => volumenSet.add(c.volumen.id))
  );

  const volumenes = [...volumenSet];

  const rows = planta.operaciones.map(op => {
    const row: any = { id: op.id, name: op.name };

    volumenes.forEach(volumenId => {
      const costo = op.costos.find(c => c.volumen.id === volumenId);
      row[volumenId] = costo ? `${costo.moneda} ${Number(costo.costo).toFixed(2)}` : "-";
    });

    return row;
  });

  const columns = [
    { field: "name", headerName: "Operación", width: 200 },
    ...volumenes.map(id => ({
      field: id,
      headerName: id, 
      width: 150
    }))
  ];

  return { rows, columns };
}
