import { DataGrid } from "@mui/x-data-grid";

interface CostosGridProps {
  rows: any[];
  columns: any[];
  onCellClick?: (params: any) => void;
}

export default function CostosGrid({
  rows,
  columns,
  onCellClick,
}: CostosGridProps) {
  console.log(onCellClick ? "onCellClick recibido" : "no hay onCellClick");
  console.log("onCellClick", onCellClick);
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      pageSizeOptions={[5, 10, 20]}
      onCellClick={(params) => {
        console.log("celda clickeada", params);

        if (onCellClick) {
          console.log("ejecutando callback onCellClick");
          onCellClick(params);
        }
      }}
    />
  );
}
