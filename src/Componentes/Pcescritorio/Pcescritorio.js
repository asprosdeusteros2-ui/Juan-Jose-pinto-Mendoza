import { Link, useNavigate } from "react-router-dom";
import "./Pcescritorio.css";
import pc1 from "./pc1.webp";
import pc2 from "./pc2.jpg";
import pc3 from "./pc3.jpg";

const computadoras = [
  { nombre: "CPU Dell Optiplex 7090", modelo: "MT 360W core i9", img: pc1 },
  { nombre: "Pc de Escritorio 400 G7", modelo: "CORE i5-10500 HP", img: pc2 },
  { nombre: "Pc de Escritorio Vostro 3681", modelo: "SFF 10TH GEN i3", img: pc3 }
];

export default function Pcescritorio() {
  const navigate = useNavigate();

  const comprar = (producto) =>
    navigate("/venta", {
      state: { producto, titulo: "Compra de Pc de Escritorio" }
    });

  return (
    <div className="py-4">
      <div className="container">
        <div className="row">
          {computadoras.map((p) => (
            <div className="col-lg-4 formato3" key={p.modelo}>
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
