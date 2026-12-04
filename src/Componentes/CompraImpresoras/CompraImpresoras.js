import { Link, useLocation } from "react-router-dom";
import "../Venta/Venta.css";

// Pagina de la Practica 7: "Compra de Impresoras"
export default function CompraImpresoras() {
  const { state } = useLocation();

  return (
    <div className="venta-contenedor">
      <h3>Empresa SoftTech s.r.l.</h3>
      <h4>Compra de Impresoras</h4>
      {state?.producto && <p className="venta-producto">{state.producto}</p>}
      <Link to="/" className="btn btn-warning mt-3">
        Volver a la página principal
      </Link>
    </div>
  );
}
