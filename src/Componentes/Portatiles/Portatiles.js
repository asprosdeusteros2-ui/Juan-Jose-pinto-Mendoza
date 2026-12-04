import { Link, useNavigate } from "react-router-dom";
import "./Portatiles.css";
import p1 from "./portatil1.jpg";
import p2 from "./portatil2.webp";
import p3 from "./portatil3.jpg";

const portatiles = [
  { nombre: "Laptop Dell Inspiron", modelo: "5502 Core i5", img: p1 },
  { nombre: "Laptop Dell NB Inspiron", modelo: "3501 Core i7 11va", img: p2 },
  { nombre: "Laptop HP Pavilion", modelo: "gaming Core i7", img: p3 }
];

export default function Portatiles() {
  const navigate = useNavigate();

  const comprar = (producto) =>
    navigate("/venta", { state: { producto, titulo: "Compra de Portatiles" } });

  return (
    <div className="py-4">
      <div className="container">
        <div className="row">
          {portatiles.map((p) => (
            <div className="col-lg-4 formato4" key={p.modelo}>
              <div className="card h-100">
                <img src={p.img} className="card-img-top" alt={p.nombre} />
                <div className="card-body">
                  <h5 className="card-title">{p.nombre}</h5>
                  <p className="card-text">Modelo: {p.modelo}</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => comprar(`${p.nombre} ${p.modelo}`)}
                  >
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center mt-4">
        <Link to="/" className="btn btn-warning">
          Volver a la pagina Principal
        </Link>
      </div>
    </div>
  );
}
