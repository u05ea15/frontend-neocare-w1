
type ColumnProps = {
    title:string;
};

export default function Columna({title}: ColumnProps) {
    
    return(
        <div
            style={{
            border: "1px solid gray",
            borderRadius: "5px",
            padding: "10px",
            width: "250px",
            minHeight: "300px",
            marginRight: "10px",
            backgroundColor: "#f5f5f5",
            }}
        >
      <h2>{title}</h2>
      {/* Aquí se añadirán las tarjetas en el futuro */}
    </div>
    )
}
