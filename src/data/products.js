import image10 from "../assets/images/products/auriculares-stereo.webp";
import image9 from "../assets/images/products/parlante-rueda.webp";
import image8 from "../assets/images/products/pistola-masajeadora.webp";
import image7 from "../assets/images/products/barra-sonido-noga.webp";
import image6 from "../assets/images/products/auriculares-m25.webp";
import image5 from "../assets/images/products/barra-magnetica.webp";
import image4 from "../assets/images/products/auriculares-m19.webp";
import image3 from "../assets/images/products/inflador-digital.webp";
import image2 from "../assets/images/products/sandwichera-oniga.webp";
import image1 from "../assets/images/products/parlante-malibu.webp";
import image0 from "../assets/images/products/auriculares-p9.webp";
export const groups = ["Todos", "Audio", "Hogar", "Tecnología", "Bienestar"];
const items = [
  [
    image0,
    "Auriculares P9 Plus Max",
    1,
    "Auriculares de vincha con almohadillas envolventes.",
  ],
  [
    image1,
    "Parlante Malibu BS-09",
    1,
    "Parlante portátil con iluminación RGB y correa.",
  ],
  [
    image2,
    "Sandwichera Oniga",
    2,
    "Sandwichera eléctrica con luz indicadora y placas triangulares.",
  ],
  [
    image3,
    "Inflador portátil digital",
    3,
    "Pantalla digital y adaptadores para distintas válvulas.",
  ],
  [
    image4,
    "Auriculares M19",
    1,
    "Auriculares inalámbricos con indicador de carga en el estuche.",
  ],
  [
    image5,
    "Barra magnética",
    2,
    "Soporte de pared para organizar cuchillos y utensilios metálicos.",
  ],
  [
    image6,
    "Auriculares gamer M25",
    1,
    "Auriculares inalámbricos con modos de juego y música.",
  ],
  [
    image7,
    "Barra de sonido Noga",
    1,
    "Parlante horizontal con iluminación multicolor.",
  ],
  [
    image8,
    "Pistola masajeadora",
    4,
    "Masajeador de mano con cabezales intercambiables.",
  ],
  [
    image9,
    "Parlante rueda RGB",
    1,
    "Parlante con diseño de neumático y aro multicolor.",
  ],
  [
    image10,
    "Auriculares Stereo",
    1,
    "Auriculares inalámbricos con estuche compacto de carga.",
  ],
];

export const products = items.map(([image, name, category, description]) => ({
  image,
  name,
  category,
  description,
}));
