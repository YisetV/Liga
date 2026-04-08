import { BrowserRouter as Router,Route, Routes, Link } from 'react-router'

import { useState } from 'react'
import './App.css'
import Equipo from './Equipo'
import Favoritos from './Favoritos'
import Home from './Home'
import Informativa from './Informativa'
import Original from './Original'
import Usuario from './Usuario'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <>
    <Router>
      <nav className='c-menu'>
      <Link to="/Favoritos">Fav</Link>
      <Link to="/Home">Hom</Link>
      <Link to="/Informativa">Inf</Link>
      <Link to="/Original">Orig</Link>
      <Link to="/Usuario">Usu</Link>

      </nav>

      <Routes>
        <Route path='/Home' element={<Home/>} />
        <Route path='/Favoritos' element={<Favoritos/>} />
        <Route path='/Original' element={<Original/>} />
        <Route path='/Usuario' element={<Usuario/>} />
        <Route path='/Informativa' element={<Informativa/>} />
        <Route path='/equipo/:equipo' element={<Equipo/>} />
      </Routes>
    </Router>
    
    </>
  )
}

export default App
