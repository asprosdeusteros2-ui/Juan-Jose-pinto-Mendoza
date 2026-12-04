import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import NavBar from "./Componentes/NavBar/NavBar";
import Home from "./Componentes/Home/Home";
import Footer from "./Componentes/Footer/Footer";
import Escaners from "./Componentes/Escaners/Escaners";
import Portatiles from "./Componentes/Portatiles/Portatiles";
import Pcescritorio from "./Componentes/Pcescritorio/Pcescritorio";
import Impresoras from "./Componentes/Impresoras/Impresoras";
import Contactanos from "./Componentes/Contactanos/Contactanos";
import Preguntas from "./Componentes/Preguntas/Preguntas";
import Venta from "./Componentes/Venta/Venta";
import Comprar from "./Componentes/Comprar/Comprar";
import CompraImpresoras from "./Componentes/CompraImpresoras/CompraImpresoras";

// Al cambiar de página se vuelve al inicio del documento
function ScrollArriba() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollArriba />
        <NavBar />
        <main className="contenido">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Escaners" element={<Escaners />} />
            <Route path="/Portatiles" element={<Portatiles />} />
            <Route path="/Pcescritorio" element={<Pcescritorio />} />
            <Route path="/Impresoras" element={<Impresoras />} />
            <Route path="/preguntas" element={<Preguntas />} />
            <Route path="/contactos" element={<Contactanos />} />
            <Route path="/comprar" element={<Comprar />} />
            <Route path="/venta" element={<Venta />} />
            <Route path="/compra-impresoras" element={<CompraImpresoras />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}
