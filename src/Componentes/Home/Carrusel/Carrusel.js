import { useState } from "react";
/* Importa el componente Carousel de react-bootstrap con un nombre local */
import DepBootStrapCarr from "react-bootstrap/Carousel";
import Img1 from "./img1.jpeg";
import Img2 from "./img2.jpeg";
import Img3 from "./img3.jpeg";

function Carrusel() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <DepBootStrapCarr activeIndex={index} onSelect={handleSelect}>
      <DepBootStrapCarr.Item>
        <img
          className="d-block mx-auto w-75 h-50 img-fluid rounded"
          src={Img1}
          alt="venta mayor"
        />
      </DepBootStrapCarr.Item>
      <DepBootStrapCarr.Item>
        <img
          className="d-block mx-auto w-75 h-50 img-fluid rounded"
          src={Img2}
          alt="info venta mayor"
        />
      </DepBootStrapCarr.Item>
      <DepBootStrapCarr.Item>
        <img
          className="d-block mx-auto w-75 h-50 img-fluid rounded"
          src={Img3}
          alt="info venta mayor"
        />
      </DepBootStrapCarr.Item>
    </DepBootStrapCarr>
  );
}

export default Carrusel;
