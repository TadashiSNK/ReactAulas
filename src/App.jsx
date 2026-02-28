import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Contato from './Pages/Contato'
import NotFound from './Pages/NotFound'
import NavMenu from './Components/NavMenu'
import Kevin from './Pages/Kevin'

function App() {

  return (
    <BrowserRouter>
        <NavMenu></NavMenu>
      <Routes>
        <Route path='/' Component={Home}/>
        <Route path='/contato' Component={Contato}/>
        <Route path='/kevin' Component={Kevin}/>
        <Route path='/*' Component={NotFound}/>
      </Routes>
    </BrowserRouter>

  )
}

export default App
