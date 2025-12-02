import { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { GET_COSTOS_POR_PLANTA } from "../graphql/queries/costosPorPlanta.query";
import type { GetPlantasResponse, Operacion, Volumen } from "../graphql/types";
import { transformData } from "../utils/transformData";
import CostosGrid from "./CostosGrid";
import AddCostoModal from "./AddCostoModal";
import { Button } from "@mui/material";

export default function CostosTable() {
  const [modalCostoOpen, setModalCostoOpen] = useState(false);
  const [operacionSeleccionada, setOperacionSeleccionada] = useState<
    Operacion | undefined
  >(undefined);
  const [volumenSeleccionado, setVolumenSeleccionado] = useState<
    Volumen | undefined
  >(undefined);
  const [costoInicial, setCostoInicial] = useState<string>("");

  const { data, loading, error, refetch } = useQuery<GetPlantasResponse>(
    GET_COSTOS_POR_PLANTA,
    { variables: { name: "Peru" } }
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data?.costosPorPlanta) return <div>No hay datos</div>;

  const planta = data.costosPorPlanta;
  const { rows, columns } = transformData(planta);

  // Abrir modal para editar costo
  const handleCellClick = (params: any) => {
    console.log("celda clickeada", params);
    const operacion = planta.operaciones.find(
      (op) => op.id === params.row.operacionId
    );
    if (!operacion) return;

    // El campo "params.field" debe ser el id del volumen
    const volumenId = params.field;
    const volumen = operacion.costos.find(
      (c) => c.volumen.id === volumenId
    )?.volumen;
    const costoActual =
      operacion.costos.find((c) => c.volumen.id === volumenId)?.costo ?? "";

    setOperacionSeleccionada(operacion);
    setVolumenSeleccionado(volumen);
    setCostoInicial(costoActual.toString());
    setModalCostoOpen(true);

    console.log("click celda", { operacion, volumen, costoActual });
  };

  return (
    <div style={{ width: "100%", padding: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <h2>Costos de Planta: {planta.name}</h2>
        <Button
          variant="contained"
          color="primary"
          onClick={() => {
            setOperacionSeleccionada(undefined);
            setVolumenSeleccionado(undefined);
            setCostoInicial("");
            setModalCostoOpen(true);
          }}
        >
          + Agregar Costo
        </Button>
      </div>

      <div style={{ height: 500 }}>
        <CostosGrid
          rows={rows}
          columns={columns}
          onCellClick={(params) => {
            console.log("celda clickeada", params);
            handleCellClick(params);
          }}
        />
      </div>

      <AddCostoModal
        open={modalCostoOpen}
        onClose={() => setModalCostoOpen(false)}
        planta={planta}
        operacion={operacionSeleccionada}
        volumenInicial={volumenSeleccionado}
        costoInicial={costoInicial}
        onSuccess={() => refetch()}
      />
    </div>
  );
}
