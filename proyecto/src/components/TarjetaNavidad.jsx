function TarjetaNavidad({ titulo, descripcion, etiqueta }) {
  return (
    <div className="card h-100 border-danger shadow-sm">
      <div className="card-body d-flex flex-column">
        <span className="badge bg-success mb-2 align-self-start">{etiqueta}</span>
        <h5 className="card-title text-danger">{titulo}</h5>
        <p className="card-text text-secondary flex-grow-1">{descripcion}</p>
      </div>
    </div>
  );
}

export default TarjetaNavidad;