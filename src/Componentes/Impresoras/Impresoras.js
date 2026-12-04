import { Link, useNavigate } from "react-router-dom";
import "./Impresoras.css";
import i1 from "./impresora1.jpg";
import i2 from "./impresora2.jpg";
import i3 from "./impresora3.jpg";
import i4 from "./impresora4.jpg";
import i5 from "./impresora5.jpg";
import i6 from "./impresora6.jpg";

const impresoras = [
  { nombre: "Impresora Matricial", modelo: "LQ-590II EPSON", img: i1 },
  { nombre: "Impresora LaserJet Enterprise", modelo: "M612dn HP", img: i2 },
  { nombre: "Impresora matricial", modelo: "Epson LQ590II", img: i3 },
  { nombre: "Impresora Epson L120", modelo: "L120 EPSON", img: i4 },
  { nombre: "Impresora EcoTank M1180 EPSON", modelo: "M1180 EPSON", img: i5 },
  { nombre: "Impresora EcoTank L8050 EPSON", modelo: "L8050 EPSON", img: i6 }
];

export default function Impresoras() {
  const navigate = useNavigate();

  // Al comprar una impresora se muestra la pagina "Compra de Impresoras"
  const comprar = (producto) =>
    navigate("/compra-impresoras", {
      state: { producto, titulo: "Compra de Impresoras" }
    });

  return (
    <div className="py-4">
      <div className="container">
        <div className="row">
          {impresoras.map((p) => (
            <div className="col-lg-4 formato2" key={`${p.modelo}-${p.img}`}>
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
