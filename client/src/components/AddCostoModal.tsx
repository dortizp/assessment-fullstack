import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";
import { useMutation } from "@apollo/client/react";
import { UPSERT_COSTO } from "../graphql/mutations/upsertCosto.mutation";
import type { Planta, Volumen, Operacion } from "../graphql/types";

interface UpsertCostoResponse {
  upsertCosto: {
    id: string;
    costo: number;
    moneda: string;
    volumen: Volumen;
    operacion: Operacion;
  };
}

interface Props {
  open: boolean;
  onClose: () => void;
  planta: Planta;
  operacion?: Operacion;
  volumenInicial?: Volumen;
  costoInicial?: string;
  onSuccess: () => void;
}

export default function AddCostoModal({
  open,
  onClose,
  planta,
  operacion,
  volumenInicial,
  costoInicial,
  onSuccess,
}: Props) {
  const [volumenId, setVolumenId] = useState<string>(volumenInicial?.id ?? "");
  const [costo, setCosto] = useState<string>(costoInicial ?? "");
  const [moneda] = useState("USD");

  const [upsertCosto, { loading }] =
    useMutation<UpsertCostoResponse>(UPSERT_COSTO);

  const volumenesUnicos = Array.from(
    new Map(
      planta.operaciones
        .flatMap((op) => op.costos.map((c) => c.volumen))
        .map((v) => [v.id, v])
    ).values()
  );

  // Actualizar cuando se abre el modal con otra operación o volumen
  useEffect(() => {
    setVolumenId(volumenInicial?.id ?? "");
    setCosto(costoInicial ?? "");
  }, [volumenInicial, costoInicial, open]);

  const handleSave = async () => {
    if (!volumenId || !costo) return;
    if (!operacion) return;

    try {
      await upsertCosto({
        variables: {
          operacionId: operacion.id,
          volumenId: Number(volumenId),
          costo: Number(costo),
          moneda,
        },
      });

      setVolumenId("");
      setCosto("");
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error agregando/modificando costo:", error);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{operacion ? "Editar Costo" : "Agregar Costo"}</DialogTitle>
      <DialogContent>
        <TextField
          select
          fullWidth
          label="Volumen"
          value={volumenId}
          onChange={(e) => setVolumenId(e.target.value)}
          margin="dense"
        >
          {volumenesUnicos.map((v) => (
            <MenuItem key={v.id} value={v.id}>
              {v.name} ({v.volumenKg} kg)
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth
          label="Costo"
          type="number"
          margin="dense"
          value={costo}
          onChange={(e) => setCosto(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!volumenId || !costo || loading}
        >
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
