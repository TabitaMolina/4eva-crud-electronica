function Buscador({ terminoBusqueda, setTerminoBusqueda }) {
  return (
    <div className="row mb-4">
      <div className="col-md-8 mx-auto">
        <div className="input-group">
          <span className="input-group-text">Buscar</span>
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por codigo, producto o descripcion..."
            value={terminoBusqueda}
            onChange={(e) => setTerminoBusqueda(e.target.value)}
          />
          {terminoBusqueda && (
            <button 
              className="btn btn-outline-secondary" 
              onClick={() => setTerminoBusqueda('')}
              type="button"
            >
              Limpiar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Buscador