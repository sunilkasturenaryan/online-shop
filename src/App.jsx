import { useState } from 'react'
import {BrowserRouter,Routes, Route } from "react-router-dom";
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './Header'
import Product from "./Product";
import Cartlist from './Cartlist'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Header />
    <Routes>
    <Route path="/" element={<Product/>}></Route>
    <Route path="/Cartlist" element={<Cartlist/>}></Route>
    
    </Routes>
    
    </BrowserRouter>
    </>
  )
}

export default App
