import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Comprar.css";

const dosDigitos = (n) => String(n).padStart(2, "0");

const fechaActual = () => {
  const d = new Date();
  return `${d.getFullYear()}-${dosDigitos(d.getMonth() + 1)}-${dosDigitos(d.getDate())}`;
};

const horaActual = () => {
  const d = new Date();
  return `${dosDigitos(d.getHours())}:${dosDigitos(d.getMinutes())}`;
};

// Pregunta 3: formulario Bootstrap con los datos del cliente.
export default function Comprar() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [datos, setDatos] = useState({
    nombre: "",
    producto: state?.producto ?? "",
    precio: state?.precio ?? "",
    fecha: fechaActual(),
    hora: horaActual(),
    vendedor: "",
    observaciones: ""
  });

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  // Pregunta 4: Aceptar envía los datos como parámetro a Venta.js
  const aceptar = (e) => {
    e.preventDefault();
    navigate("/venta", { state: datos });
  };

  const campo = (etiqueta, name, tipo = "text", extra = {}) => (
    <div className="row mb-3 align-items-center">
      <label htmlFor={name} className="col-sm-3 col-form-label text-sm-end fw-bold">
        {etiqueta}
      </label>
      <div className={tipo === "date" ? "col-sm-5" : "col-sm-9"}>
        <input
          id={name}
          name={name}
          type={tipo}
          className="form-control"
          value={datos[name]}
          onChange={cambiar}
          {...extra}
        />
      </div>
    </div>
  );

  return (
    <div className="container formulario-compra">
      <form className="p-3 rounded" onSubmit={aceptar}>
        <h6 className="fw-bold mb-4">DATOS DEL CLIENTE</h6>
        {campo("Nombre completo", "nombre", "text", { required: true })}
        {campo("Producto", "producto", "text", { required: true })}
        {campo("Precio", "precio", "number", { required: true, min: 0 })}
        {campo("Fecha", "fecha", "date", { required: true })}
        {campo("Hora", "hora", "time", { required: true })}
        {campo("Nombre del vendedor", "vendedor", "text", { required: true })}
        {campo("Observaciones", "observaciones")}
        <div className="d-flex justify-content-end gap-1">
          <button
            type="button"
            className="btn btn-info text-white"
            onClick={() => navigate("/Escaners")}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn-danger">
            Aceptar
          </button>
        </div>
      </form>
    </div>
  );
}
