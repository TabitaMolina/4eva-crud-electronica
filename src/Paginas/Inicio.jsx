import { Link } from 'react-router-dom'

function Inicio() {
  return (
    <div className="text-center">
        <div class="card  border-light mb-3 position-relative" >
            <img src="/img/portada.png" className="card-img-top mb-1" alt="Banner Principal" />
            <div className="card-img-overlay d-flex align-items-left"> 
                <div className="col-4"> 
                    <h1 className="display-3 mb-5">Portal de Articulos Electronicos</h1> 
                    <p className="lead fw-bold">Gestiona tu inventario con un CRUD completo usando React y Local Storage</p> 
                </div>
            </div>
        </div>
      <div className="row mt-5">
        <div className="col-md-3">
          <div className="card h-100">
            <div className="card-body">
              <img src="/img/crear.png" alt="Crear" className="mb-2" style={{ width: '50px' }} />
              <h2>Crear</h2>
              <h5>Agregar Productos</h5>
              <p>Registra nuevos productos</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card h-100">
            <div className="card-body">
              <img src="/img/listar.png" alt="Listar" className="mb-2" style={{ width: '50px' }} />
              <h2>Listar</h2>
              <h5>Visualizar Productos</h5>
              <p>Tabla con todos los productos</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card h-100">
            <div className="card-body">
              <img src="/img/actualizar.png" alt="Actualizar" className="mb-2" style={{ width: '50px' }} />
              <h2>Actualizar</h2>
              <h5>Editar Productos</h5>
              <p>Modifica productos existentes</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card h-100">
            <div className="card-body">
              <img src="/img/eliminar.png" alt="Eliminar" className="mb-2" style={{ width: '50px' }} />
              <h2>Eliminar</h2>
              <h5>Borrar Productos</h5>
              <p>Elimina productos del inventario</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-8 mx-auto">
          <div className="card">
            <div className="card-body">
              <h5>Sistema de Gestion de Inventario</h5>
              <ul className="text-start">
                <li><strong>Crear</strong> nuevos productos</li>
                <li><strong>Leer</strong> y listar todos los productos</li>
                <li><strong>Actualizar</strong> productos existentes</li>
                <li><strong>Eliminar</strong> productos del inventario</li>
                <li><strong>Buscar</strong> productos por criterios</li>
              </ul>
              <Link to="/productos" className="btn btn-primary">Ir a Productos</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Inicio