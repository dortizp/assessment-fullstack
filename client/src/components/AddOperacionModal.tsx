import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { useMutation } from "@apollo/client/react";
import { CREATE_OPERACION } from "../graphql/mutations/createOperacion.mutation";
import type { Planta } from "../graphql/types";

// Tipado de la respuesta de la mutación
interface CreateOperacionResponse {
  addOperacion: {
    id: string;
    name: string;
  };
}

interface Props {
  open: boolean;
  onClose: () => void;
  planta: Planta;
  onSuccess: () => void; // para hacer refetch
}

export default function AddOperacionModal({ open, onClose, planta, onSuccess }: Props) {
  const [operacionName, setOperacionName] = useState("");

  const [createOperacion, { loading }] = useMutation<CreateOperacionResponse>(CREATE_OPERACION);

  const handleSave = async () => {
    if (!operacionName.trim()) return;

    try {
      await createOperacion({
        variables: { name: operacionName.trim(), plantaId: planta.id },
      });

      setOperacionName(""); // reset
      onSuccess();          // refetch
      onClose();            // cerrar modal
    } catch (error) {
      console.error("Error creando operación:", error);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Agregar Nueva Operación</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label="Nombre de la Operación"
          value={operacionName}
          onChange={(e) => setOperacionName(e.target.value)}
          margin="dense"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!operacionName.trim() || loading}
        >
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
