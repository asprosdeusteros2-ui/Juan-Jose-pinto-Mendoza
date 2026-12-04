import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import "./Escaners.css";
import e1 from "./escaner1.jpg";
import e2 from "./escaner2.jpg";
import e3 from "./escaner3.jpg";
import e4 from "./escaner4.webp";
import e5 from "./escaner5.jpg";

const escaners = [
  { nombre: "Escaner Fujitsu FI-7260", precio: 7000, img: e1 },
  { nombre: "Escaner Fujitsu FI-7280", precio: 7500, img: e2 },
  { nombre: "Escaner Fujitsu FI-7600", precio: 9100, img: e3 },
  { nombre: "Escaner Fujitsu FI-7460", precio: 8200, img: e4 },
  { nombre: "Escaner Fujitsu FI-7700", precio: 9800, img: e5 }
];

export default function Escaners() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  // Pregunta 3: el botón Comprar lleva al formulario (Comprar.js)
  // enviando el escáner que se está viendo como parámetro.
  const comprar = () => {
    const { nombre, precio } = escaners[index];
    navigate("/comprar", { state: { producto: nombre, precio } });
  };

  return (
    <div className="fondo-escaners">
      {/* Pregunta 1: carrusel de 5 imágenes de escaners */}
      <Carousel
        activeIndex={index}
        onSelect={setIndex}
        interval={null}
        className="carrusel-escaners"
      >
        {escaners.map((e) => (
          <Carousel.Item key={e.nombre}>
            <div className="tarjeta-escaner">
              <img src={e.img} alt={e.nombre} />
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      <p className="nombre-escaner">
        {escaners[index].nombre} - {escaners[index].precio} Bs.
      </p>
      <button className="btn btn-primary" onClick={comprar}>
        Comprar
      </button>

      <div className="mt-4 pb-3">
        <Link to="/" className="btn btn-warning btn-sm">
          Volver a la pagina Principal
        </Link>
      </div>
    </div>
  );
}
