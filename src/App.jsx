import { BrowserRouter as Router, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Inicio from './Paginas/Inicio'
import Productos from './Paginas/Productos'
import Contacto from './Paginas/Contacto'
import NuestraEmpresa from './Paginas/NuestraEmpresa'
import './App.css'

function App() {
  // Estado global de productos
  const [productos, setProductos] = useState(() => {
    const guardados = localStorage.getItem('productos')
    return guardados ? JSON.parse(guardados) : []
  })

  useEffect(() => {
    localStorage.setItem('productos', JSON.stringify(productos))
  }, [productos])

  // CRUD - CREAR (Agregar producto)
  function agregarProducto(producto) {
    const nuevoProducto = {
      ...producto,
      id: Date.now()
    }
    setProductos([...productos, nuevoProducto])
  }


  //  CRUD - ACTUALIZAR (Editar producto)
  function actualizarProducto(productoActualizado) {
    setProductos(productos.map(p => 
      p.id === productoActualizado.id ? productoActualizado : p
    ))
  }

  //  CRUD - ELIMINAR (Eliminar producto)
  function eliminarProducto(id) {
    if (window.confirm('¿Esta seguro de eliminar este producto?')) {
      setProductos(productos.filter(p => p.id !== id))
    }
  }

  //  BUSCAR productos
  function buscarProductos(termino) {
    if (!termino) return productos
    const terminoLower = termino.toLowerCase()
    return productos.filter(p =>
      p.codigo.toLowerCase().includes(terminoLower) ||
      p.producto.toLowerCase().includes(terminoLower) ||
      p.descripcion.toLowerCase().includes(terminoLower)
    )
  }

  const formatoCLP = (n) => new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(n)

  return (
    <Router>
      <div className="App">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <Link className="navbar-brand" to="/">Portal Electronico</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Inicio</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/productos">Productos</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contacto">Contacto</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/empresa">Nuestra Empresa</Link>
                </li>
              </ul>
              <span className="badge bg-light text-dark">
                Productos: {productos.length}
              </span>
            </div>
          </div>
        </nav>

        <div className="container mt-4">
          <Route exact path="/" component={Inicio} />
          <Route path="/productos" render={() => (
            <Productos
              productos={productos}
              agregarProducto={agregarProducto}
              actualizarProducto={actualizarProducto}
              eliminarProducto={eliminarProducto}
              buscarProductos={buscarProductos}
              formatoCLP={formatoCLP}
            />
          )} />
          <Route path="/contacto" component={Contacto} />
          <Route path="/empresa" component={NuestraEmpresa} />
        </div>
      </div>
    </Router>
  )
}

export default App