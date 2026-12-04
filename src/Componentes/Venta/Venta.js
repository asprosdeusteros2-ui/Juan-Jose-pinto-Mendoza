import { Link, Navigate, useLocation } from "react-router-dom";
import "./Venta.css";

// Pregunta 4: recibe los datos del cliente como parámetro (location.state)
export default function Venta() {
  const { state } = useLocation();

  // Si se entra directo a /venta (sin datos) se vuelve a la página principal
  if (!state) return <Navigate to="/" replace />;

  return (
    <div className="venta-contenedor">
      <h2 className="venta-titulo">Sistema integrado Softtech s.r.l.</h2>
      <h3>Venta realizada con éxito</h3>
      <p>Cliente: {state.nombre}</p>
      <p>Producto: {state.producto}</p>
      <p>Precio: {state.precio} Bs.</p>
      <p>
        Fecha: {state.fecha} &nbsp; Hora: {state.hora}
      </p>
      <p>Vendedor: {state.vendedor}</p>
      <p>Observaciones: {state.observaciones || "Ninguno"}</p>
      <Link to="/">Volver a la pagina principal</Link>
    </div>
  );
}
