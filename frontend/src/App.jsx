import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Encabezado from "./components/Encabezado";
import Footer from "./components/Footer";
import Turnos from "./components/Turnos";
import FormEditar from "./components/FormEditar";
import FormAlta from "./components/FormAlta";
import './App.css'

function App() {

  // lógica funcional previa a la construcción del resultado renderizable del componente


  return (
    <BrowserRouter>
      <div>
        <Encabezado />
        <Routes>
          <Route path="/" element={<Turnos />} />
          <Route path="/editar/:id" element={<FormEditar />} />
          <Route path="/nueva" element={<FormAlta />} />
          <Route path="/duplicar/:id" element={<FormAlta />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App;
