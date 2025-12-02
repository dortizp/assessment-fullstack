import React, { useState } from "react";
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { ApolloProvider, useQuery } from "@apollo/client/react";
import Loading from "./components/Loading";
import CostosGrid from "./components/CostosGrid";
import { GET_COSTOS_POR_PLANTA } from "./graphql/queries/costosPorPlanta.query";
import { transformData } from "./utils/transformData";
import AddCostoModal from "./components/AddCostoModal";
import { Button } from "@mui/material";
import AddOperacionModal from "./components/AddOperacionModal";
import type { GetPlantasResponse, Operacion } from "./graphql/types";

const client = new ApolloClient({
  link: new HttpLink({ uri: "http://localhost:4000" }),
  cache: new InMemoryCache(),
});

function CostosTable() {
  const [modalCostoOpen, setModalCostoOpen] = useState(false);
  const [modalOperacionOpen, setModalOperacionOpen] = useState(false);
  const [operacionSeleccionada, setOperacionSeleccionada] =
    useState<Operacion | null>(null);

  const { data, loading, error, refetch } = useQuery<GetPlantasResponse>(
    GET_COSTOS_POR_PLANTA,
    { variables: { name: "Peru" } }
  );

  if (loading) return <Loading />;
  if (error) return <div>Error: {error.message}</div>;
  if (!data?.costosPorPlanta) return <div>No hay datos</div>;

  const planta = data.costosPorPlanta;
  const { rows, columns } = transformData(planta);

  const handleCellClick = (params: any) => {
    setOperacionSeleccionada(params.row.operacion);
    setModalCostoOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header con botón */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Costos Indirectos - {planta.name}
            </h1>
            <p className="text-gray-600 text-sm">
              Tabla de costos por operación y volumen
            </p>
          </div>

          <Button
            variant="contained"
            onClick={() => setModalOperacionOpen(true)}
          >
            + Agregar Operación
          </Button>

          <AddOperacionModal
            open={modalOperacionOpen}
            onClose={() => setModalOperacionOpen(false)}
            planta={planta}
            onSuccess={() => refetch()}
          />
        </div>

        <div
          className="bg-white shadow-lg rounded-lg p-4"
          style={{ height: 600 }}
        >
          <CostosGrid rows={rows} columns={columns} />
        </div>

        <div className="mt-6 flex justify-between text-gray-600 text-sm">
          <span>
            <strong>{planta.operaciones.length}</strong> operaciones
          </span>
          <span>
            <strong>{columns.length - 1}</strong> volúmenes diferentes
          </span>
        </div>
      </div>

      <AddCostoModal
        open={modalCostoOpen}
        onClose={() => setModalCostoOpen(false)}
        planta={planta}
        operacion={operacionSeleccionada}
        onSuccess={() => refetch()}
      />
    </div>
  );
}

export default function Root() {
  return (
    <ApolloProvider client={client}>
      <CostosTable />
    </ApolloProvider>
  );
}
