import { useState } from 'react';

function ContadorRegalos() {
  const [regalos, setRegalos] = useState(3);
  const [mensaje, setMensaje] = useState('Lista navideña abierta');

  function agregarRegalo() {
    setRegalos((prev) => prev + 1);
    setMensaje('Se añadió un regalo más a la lista');
  }

  function quitarRegalo() {
    setRegalos((prev) => (prev > 0 ? prev - 1 : 0));
    setMensaje('Se quitó un regalo de la lista');
  }

  function reiniciar() {
    setRegalos(0);
    setMensaje('Contador reiniciado');
  }

  return (
    <div className="card border-success shadow-sm p-4">
      <h4 className="text-success mb-2">Contador de Regalos Navideños</h4>
      <p className="text-muted mb-3">Estado actual: {mensaje}</p>
      <div className="display-5 fw-bold text-danger mb-3">{regalos} regalos</div>
      <div className="d-flex flex-wrap gap-2">
        <button type="button" className="btn btn-success" onClick={agregarRegalo}>
          + Agregar regalo
        </button>
        <button type="button" className="btn btn-outline-danger" onClick={quitarRegalo}>
          - Quitar regalo
        </button>
        <button type="button" className="btn btn-secondary" onClick={reiniciar}>
          Reiniciar
        </button>
      </div>
    </div>
  );
}

export default ContadorRegalos;