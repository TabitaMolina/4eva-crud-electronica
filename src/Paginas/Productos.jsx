import { useState } from 'react'
import Buscador from '../Componentes/Buscador'

function Productos({ 
  productos, 
  agregarProducto, 
  actualizarProducto, 
  eliminarProducto, 
  buscarProductos,
  formatoCLP 
}) {
  const [terminoBusqueda, setTerminoBusqueda] = useState('')
  const [productoEditando, setProductoEditando] = useState(null)

  // Estado del formulario
  const [formulario, setFormulario] = useState({
    codigo: '',
    producto: '',
    descripcion: '',
    precio: '',
    cantidad: '',
    descuento: ''
  })
  const [errores, setErrores] = useState({})

  // Cargar producto para editar
  function seleccionarParaEditar(producto) {
    setProductoEditando(producto)
    setFormulario({
      codigo: producto.codigo,
      producto: producto.producto,
      descripcion: producto.descripcion,
      precio: producto.precio,
      cantidad: producto.cantidad,
      descuento: producto.descuento
    })
  }

  function cancelarEdicion() {
    setProductoEditando(null)
    setFormulario({
      codigo: '',
      producto: '',
      descripcion: '',
      precio: '',
      cantidad: '',
      descuento: ''
    })
    setErrores({})
  }

  function handleChange(e) {
    const { name, value } = e.target
    setFormulario({ ...formulario, [name]: value })
    setErrores({ ...errores, [name]: '' })
  }

  function validar() {
    const nuevosErrores = {}
    if (!formulario.codigo.trim()) nuevosErrores.codigo = 'El codigo es obligatorio'
    if (!formulario.producto.trim()) nuevosErrores.producto = 'El producto es obligatorio'
    if (!formulario.descripcion.trim()) nuevosErrores.descripcion = 'La descripcion es obligatoria'
    if (!formulario.precio || parseFloat(formulario.precio) <= 0) nuevosErrores.precio = 'Precio valido mayor a 0'
    if (!formulario.cantidad || parseInt(formulario.cantidad) < 0) nuevosErrores.cantidad = 'Cantidad valida'
    if (formulario.descuento && (parseFloat(formulario.descuento) < 0 || parseFloat(formulario.descuento) > 100)) {
      nuevosErrores.descuento = 'Descuento entre 0 y 100'
    }
    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validar()) return

    const productoData = {
      codigo: formulario.codigo.trim(),
      producto: formulario.producto.trim(),
      descripcion: formulario.descripcion.trim(),
      precio: parseFloat(formulario.precio),
      cantidad: parseInt(formulario.cantidad),
      descuento: parseFloat(formulario.descuento) || 0
    }

    if (productoEditando) {
      actualizarProducto({ ...productoData, id: productoEditando.id })
    } else {
      agregarProducto(productoData)
    }

    cancelarEdicion()
  }

  const productosFiltrados = buscarProductos(terminoBusqueda)

  return (
    <div>
      <h2>Gestion de Productos</h2> <br />

      {/* Formulario de Agregar/Editar */}
      <div className="card mb-4">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">
            {productoEditando ? 'Editar Producto' : 'Agregar Producto'}
          </h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Codigo</label>
                <input
                  type="text"
                  className={`form-control ${errores.codigo ? 'is-invalid' : ''}`}
                  name="codigo"
                  value={formulario.codigo}
                  onChange={handleChange}
                  placeholder="EJ: ELEC001"
                />
                {errores.codigo && <div className="invalid-feedback">{errores.codigo}</div>}
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Producto</label>
                <input
                  type="text"
                  className={`form-control ${errores.producto ? 'is-invalid' : ''}`}
                  name="producto"
                  value={formulario.producto}
                  onChange={handleChange}
                  placeholder="Nombre del producto"
                />
                {errores.producto && <div className="invalid-feedback">{errores.producto}</div>}
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Descripcion</label>
                <input
                  type="text"
                  className={`form-control ${errores.descripcion ? 'is-invalid' : ''}`}
                  name="descripcion"
                  value={formulario.descripcion}
                  onChange={handleChange}
                  placeholder="Breve descripcion"
                />
                {errores.descripcion && <div className="invalid-feedback">{errores.descripcion}</div>}
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">Precio</label>
                <input
                  type="number"
                  className={`form-control ${errores.precio ? 'is-invalid' : ''}`}
                  name="precio"
                  value={formulario.precio}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                />
                {errores.precio && <div className="invalid-feedback">{errores.precio}</div>}
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">Cantidad</label>
                <input
                  type="number"
                  className={`form-control ${errores.cantidad ? 'is-invalid' : ''}`}
                  name="cantidad"
                  value={formulario.cantidad}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                />
                {errores.cantidad && <div className="invalid-feedback">{errores.cantidad}</div>}
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">Descuento (%)</label>
                <input
                  type="number"
                  className={`form-control ${errores.descuento ? 'is-invalid' : ''}`}
                  name="descuento"
                  value={formulario.descuento}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  max="100"
                />
                {errores.descuento && <div className="invalid-feedback">{errores.descuento}</div>}
              </div>

              <div className="col-md-3 mb-3 d-flex align-items-end">
                <div className="w-100">
                  <button type="submit" className="btn btn-primary w-100">
                    {productoEditando ? 'Actualizar' : 'Agregar'}
                  </button>
                  {productoEditando && (
                    <button type="button" className="btn btn-secondary w-100 mt-1" onClick={cancelarEdicion}>
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Buscador */}
      <Buscador 
        terminoBusqueda={terminoBusqueda}
        setTerminoBusqueda={setTerminoBusqueda}
      />

      {/* Tabla de productos */}
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Codigo</th>
              <th>Producto</th>
              <th>Descripcion</th>
              <th className="text-end">Precio</th>
              <th className="text-center">Cantidad</th>
              <th className="text-center">Descuento</th>
              <th className="text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productosFiltrados.map(producto => (
              <tr key={producto.id}>
                <td><span className="badge bg-secondary">{producto.codigo}</span></td>
                <td><strong>{producto.producto}</strong></td>
                <td>{producto.descripcion}</td>
                <td className="text-end">{formatoCLP(producto.precio)}</td>
                <td className="text-center">{producto.cantidad}</td>
                <td className="text-center">
                  {producto.descuento > 0 ? (
                    <span className="badge bg-info">{producto.descuento}%</span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
                <td className="text-center">
                  <button 
                    className="btn btn-sm btn-warning me-1" 
                    onClick={() => seleccionarParaEditar(producto)}
                  >
                    Editar
                  </button>
                  <button 
                    className="btn btn-sm btn-danger" 
                    onClick={() => eliminarProducto(producto.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          {productosFiltrados.length === 0 && (
            <tfoot>
              <tr>
                <td colSpan="7" className="text-center text-muted py-3">
                  No hay productos registrados
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      <div className="mt-3 text-muted">
        <span className="badge bg-primary me-2">{productosFiltrados.length}</span>
        productos encontrados
        {terminoBusqueda && ` (filtrados de ${productos.length} totales)`}
      </div>
    </div>
  )
}

export default Productos