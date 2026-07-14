function NuestraEmpresa() {
  return (
    <div>
      <h2>Nuestra Empresa</h2>
      <div className="row mt-4">
        <div className="col-md-6">
          <div className="h-100 d-flex align-items-center justify-content-center bg-light rounded">
            <img 
              src="/img/nuestraempresa.jpg" 
              alt="Nuestra Empresa" 
              className="img-fluid rounded w-100"
              style={{ maxHeight: '300px', objectFit: 'cover' }}
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-body d-flex flex-column justify-content-center">
              <h4>Portal Electronico</h4>
              <p>
                Empresa chilena especializada en gestion de inventario de productos electronicos.
              </p>
              <hr />
              <p><strong>Fundada:</strong> 2020</p>
              <p><strong>Especialidad:</strong> Desarrollo con React</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NuestraEmpresa