/**
 * Catálogo centralizado — Venta Navideña Panchito Rojas
 * ----------------------------------------------------
 * Para modificar un precio o nombre:
 * Busca el código del producto (Pro1 al Pro15) y edita `price`, `name` o `description`.
 * Todos los precios están expresados en Soles peruanos (S/).
 */

const STORE_CONFIG = {
  storeName: "Venta Navideña Panchito Rojas",
  shortName: "Panchito Rojas",
  tagline: "Detalles artesanales, árboles navideños y regalos únicos hechos con cariño.",
  currencySymbol: "S/",
  christmasDate: "2026-12-25T00:00:00-05:00"
};

const CATEGORIES = [
  { id: "todos", label: "Todos", icon: "✨" },
  { id: "arboles", label: "Árboles Navideños", icon: "🎄" },
  { id: "adornos", label: "Adornos Navideños", icon: "🕯️" },
  { id: "llaveros", label: "Llaveros & Miniaturas", icon: "🧸" },
  { id: "regalos", label: "Regalos Especiales", icon: "🎁" }
];

const PRODUCTS = [
  {
    id: "Pro1",
    code: "Pro1",
    name: "Pelota Decorativa Azul y Blanca",
    category: "llaveros",
    categoryLabel: "Llaveros & Miniaturas",
    price: 25.00,
    badge: "Felpa Suave",
    featured: false,
    image: "Productos/web/Pro1.jpg",
    fallbackImage: "Productos/Pro1.jpg",
    description: "Esfera decorativa estilo balón elaborada en textura de felpa suave bicolor azul y blanco. Ideal para decorar escritorios o regalar."
  },
  {
    id: "Pro2",
    code: "Pro2",
    name: "Mini Árbol Clásico con Moño Rojo",
    category: "arboles",
    categoryLabel: "Árboles Navideños",
    price: 35.00,
    badge: "Clásico",
    featured: false,
    image: "Productos/web/Pro2.jpg",
    fallbackImage: "Productos/Pro2.jpg",
    description: "Arbolito navideño artesanal de limpiapipas verde oscuro decorado con perlas rojas y blancas y un elegante lazo rojo satinado."
  },
  {
    id: "Pro3",
    code: "Pro3",
    name: "Llavero Hamburguesa de Felpa",
    category: "llaveros",
    categoryLabel: "Llaveros & Miniaturas",
    price: 18.00,
    badge: "Llavero",
    featured: false,
    image: "Productos/web/Pro3.jpg",
    fallbackImage: "Productos/Pro3.jpg",
    description: "Divertido llavero artesanal en forma de hamburguesa suave con argolla y broche metálico dorado listo para mochilas o llaves."
  },
  {
    id: "Pro4",
    code: "Pro4",
    name: "Pastelito Decorativo Blanco y Negro",
    category: "llaveros",
    categoryLabel: "Llaveros & Miniaturas",
    price: 22.00,
    badge: "Miniatura",
    featured: false,
    image: "Productos/web/Pro4.jpg",
    fallbackImage: "Productos/Pro4.jpg",
    description: "Encantador pastelito miniatura hecho a mano con limpiapipas blanco brillante, base oscura y detalles frutales de colores."
  },
  {
    id: "Pro5",
    code: "Pro5",
    name: "Llavero Cono de Helado Tricolor",
    category: "llaveros",
    categoryLabel: "Llaveros & Miniaturas",
    price: 18.00,
    badge: "Llavero",
    featured: false,
    image: "Productos/web/Pro5.jpg",
    fallbackImage: "Productos/Pro5.jpg",
    description: "Llavero artesanal de cono dorado brillante con tres bolitas de helado en tonos pastel, cereza roja y argolla dorada."
  },
  {
    id: "Pro6",
    code: "Pro6",
    name: "Árbol Tradicional en Base (Bastones)",
    category: "arboles",
    categoryLabel: "Árboles Navideños",
    price: 55.00,
    badge: "Destacado",
    featured: true,
    image: "Productos/web/Pro6.jpg",
    fallbackImage: "Productos/Pro6.jpg",
    description: "Árbol navideño en dos tonos de verde sobre base firme marrón, adornado con mini bastones de caramelo, corona navideña, lazo rojo y punta dorada."
  },
  {
    id: "Pro7",
    code: "Pro7",
    name: "Árbol Nevado Celeste y Blanco",
    category: "arboles",
    categoryLabel: "Árboles Navideños",
    price: 52.00,
    badge: "Efecto Nieve",
    featured: false,
    image: "Productos/web/Pro7.jpg",
    fallbackImage: "Productos/Pro7.jpg",
    description: "Diseño invernal bicolor celeste y blanco con perlas perladas, copo de nieve rojo, mini corona brillante y estrella plateada en la cima."
  },
  {
    id: "Pro8",
    code: "Pro8",
    name: "Árbol Kawaii Pastel (Lila y Rosa)",
    category: "arboles",
    categoryLabel: "Árboles Navideños",
    price: 55.00,
    badge: "Kawaii",
    featured: true,
    image: "Productos/web/Pro8.jpg",
    fallbackImage: "Productos/Pro8.jpg",
    description: "Tierno arbolito navideño en tonos lila y rosa pastel con carita amigable, corazón plateado brillante, mini corona y tronco marrón."
  },
  {
    id: "Pro9",
    code: "Pro9",
    name: "Árbol Edición Santa con Estrella",
    category: "arboles",
    categoryLabel: "Árboles Navideños",
    price: 58.00,
    badge: "Favorito",
    featured: true,
    image: "Productos/web/Pro9.jpg",
    fallbackImage: "Productos/Pro9.jpg",
    description: "Árbol navideño con base roja estilo cinturón de Papá Noel y hebilla dorada, estrella brillante grande, cinta roja satinada y bastones de caramelo."
  },
  {
    id: "Pro10",
    code: "Pro10",
    name: "Vela Navideña con Flor Dorada",
    category: "adornos",
    categoryLabel: "Adornos Navideños",
    price: 38.00,
    badge: "Artesanal",
    featured: false,
    image: "Productos/web/Pro10.jpg",
    fallbackImage: "Productos/Pro10.jpg",
    description: "Vela decorativa artesanal roja con efecto de cera blanca, llama cálida y gran flor de Nochebuena dorada brillante sobre base de madera."
  },
  {
    id: "Pro11",
    code: "Pro11",
    name: "Adorno Colgante Navideño",
    category: "adornos",
    categoryLabel: "Adornos Navideños",
    price: 20.00,
    badge: "Colgante",
    featured: false,
    image: "Productos/web/Pro11.jpg",
    fallbackImage: "Productos/Pro 11 y 12.jpg",
    description: "Adorno colgante navideño en verde pino y rojo intenso, decorado con perlas blancas, pompón amarillo e hilo dorado para colgar en el árbol."
  },
  {
    id: "Pro12",
    code: "Pro12",
    name: "Muñeco de Nieve con Gorro Rojo",
    category: "adornos",
    categoryLabel: "Adornos Navideños",
    price: 28.00,
    badge: "Nuevo",
    featured: true,
    image: "Productos/web/Pro12.jpg",
    fallbackImage: "Productos/Pro 11 y 12.jpg",
    description: "Adorable muñeco de nieve artesanal con gorro rojo alto, bufanda tejida a rayas rojo y blanco, nariz naranja y botones negros."
  },
  {
    id: "Pro13",
    code: "Pro13",
    name: "Girasol Artesanal en Maceta",
    category: "regalos",
    categoryLabel: "Regalos Especiales",
    price: 32.00,
    badge: "Regalo Eterno",
    featured: false,
    image: "Productos/web/Pro13.jpg",
    fallbackImage: "Productos/Pro13.jpg",
    description: "Girasol hecho a mano en limpiapipas amarillo intenso con hojas verdes y maceta marrón acanalada. Un regalo alegre que nunca se marchita."
  },
  {
    id: "Pro14",
    code: "Pro14",
    name: "Portavasos Deadpool & Wolverine",
    category: "regalos",
    categoryLabel: "Regalos Especiales",
    price: 45.00,
    badge: "Coleccionable",
    featured: false,
    image: "Productos/web/Pro14.jpg",
    fallbackImage: "Productos/Pro14.jpeg",
    description: "Portavasos decorativo cuadrado de acabado vintage oscuro con ilustración vibrante de Deadpool y Wolverine junto a Dogpool."
  },
  {
    id: "Pro15",
    code: "Pro15",
    name: "Cuadro Navideño Iluminado LED",
    category: "adornos",
    categoryLabel: "Adornos Navideños",
    price: 75.00,
    badge: "Personalizable",
    featured: true,
    image: "Productos/web/Pro15.jpg",
    fallbackImage: "Productos/Pro15.jpg",
    description: "Cuadro caja de madera con inscripción 'Merry Christmas', árbol artesanal iluminado con luces LED, cinta de organza, corazón de bastón y espacio para foto especial."
  }
];
