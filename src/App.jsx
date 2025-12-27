import React from 'react'
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Products from './Components/Products';

import { Routes, Route } from "react-router-dom"




function App() {
  return (
    <div>

      <Navbar />

      
        <Routes>

          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/products' element={<Products/>}/>

        </Routes>
      

    
      
    </div>
  )
}

export default App
