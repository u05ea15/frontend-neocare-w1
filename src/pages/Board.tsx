import Columna from "../components/Columna"

/**
 * Componente principal para el Tablero Kanban.
 * Estructura la vista en tres columnas predefinidas: To Do, Doing y Done.
 */
export default function Board() {
  const columns = ["To Do", "Doing", "Done"];

  return (
    <div
      style={{
        display: "flex",
        padding: "20px",
      }}
    >
      {columns.map((col) => (
        <Columna key={col} title={col} />
      ))}
    </div>
  );
}