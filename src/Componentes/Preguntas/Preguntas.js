import "./Preguntas.css";

const preguntas = [
  {
    pregunta: "¿Cómo compro un producto?",
    respuesta:
      "Ingresa a la sección del producto y presiona el botón Comprar. Se mostrará la confirmación de la compra."
  },
  {
    pregunta: "¿Qué métodos de pago aceptan?",
    respuesta: "Efectivo, transferencia bancaria y código QR."
  },
  {
    pregunta: "¿Dónde están ubicadas las oficinas?",
    respuesta:
      "Av. Arce - Subsuelo 7887, Cotacota - Oficina 767 y Los Pinos - Oficina 345."
  },
  {
    pregunta: "¿Cómo puedo contactarlos?",
    respuesta:
      "En la sección Contactanos encuentras nuestras redes sociales, WhatsApp y correo electrónico."
  }
];

export default function Preguntas() {
  return (
    <div className="container preguntas">
      <h3>Preguntas frecuentes</h3>
      {preguntas.map((p) => (
        <div className="pregunta" key={p.pregunta}>
          <h5>{p.pregunta}</h5>
          <p>{p.respuesta}</p>
        </div>
      ))}
    </div>
  );
}
