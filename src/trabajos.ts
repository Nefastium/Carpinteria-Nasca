export type Project = {
  title: string;
  category: string;
  image: string;
  description: string;
  date?: string;
  material?: string;
  size?: string;
  instagram?: string;
};

export const categories = ["Todos", "Cocinas", "Placares y guardado", "Mesas y escritorios", "Muebles de estilo", "Estructuras"];

// Para sumar un trabajo: agregá las fotos en public/images (nombre.webp de 900px
// de ancho y nombre-480.webp) y una entrada acá arriba de todo.
// "material" (ej: "Roble macizo") y "size" (ej: "1,80 m x 90 cm") son opcionales:
// si los completás, aparecen al abrir la foto.
export const projects: Project[] = [
  {
    title: "Alacena a medida",
    category: "Cocinas",
    image: "alacena",
    date: "Diciembre 2026",
    description: "Cuatro puertas y un estante abierto, con frentes lisos y tiradores metálicos.",
    instagram: "https://www.instagram.com/p/Dgxc-HAG1ci/",
  },
  {
    title: "Escritorio con biblioteca",
    category: "Mesas y escritorios",
    image: "escritorio",
    date: "Junio 2026",
    description: "Escritorio, cajonera y guardado superior en un solo mueble.",
    instagram: "https://www.instagram.com/p/DaNu-SWg4_y/",
  },
  {
    title: "Sillas de estilo",
    category: "Muebles de estilo",
    image: "sillas-restauradas",
    date: "Marzo 2026",
    description: "Madera torneada, con asiento y respaldo tapizados y terminados con tachas.",
    instagram: "https://www.instagram.com/p/DV_G7h5jY4e/",
  },
  {
    title: "Vinoteca a medida",
    category: "Placares y guardado",
    image: "vinoteca",
    description: "Botelleros de pared a pared, con dos módulos centrales en cruz.",
  },
  {
    title: "Puente de jardín",
    category: "Estructuras",
    image: "exterior",
    description: "Puente curvo de madera con barandas, sobre un estanque.",
  },
  {
    title: "Cocina con isla",
    category: "Cocinas",
    image: "cocina",
    description: "Muebles blancos sin tiradores a la vista y una isla con mesada de piedra.",
  },
  {
    title: "Placard de puertas corredizas",
    category: "Placares y guardado",
    image: "placard-corredizo",
    description: "Dos puertas corredizas y un cierre superior que llega hasta el techo.",
  },
  {
    title: "Divisor curvo de madera",
    category: "Estructuras",
    image: "divisor-madera",
    description: "Listones verticales en curva: separa los ambientes y deja pasar la luz.",
  },
  {
    title: "Mesa de madera y hierro",
    category: "Mesas y escritorios",
    image: "mesa",
    description: "Tapa de madera y un detalle de hierro trabajado debajo.",
  },
  {
    title: "Tocador con espejo y banqueta",
    category: "Muebles de estilo",
    image: "personalizados",
    description: "Tocador con cajones, espejo con luces y banqueta tapizada haciendo juego.",
  },
  {
    title: "Cocina en L",
    category: "Cocinas",
    image: "renovacion",
    description: "Bajo mesada con cajones y alacenas con puertas de vidrio.",
  },
  {
    title: "Secreter con marquetería",
    category: "Muebles de estilo",
    image: "gabinete",
    description: "Cajones con herrajes de estilo y dibujos hechos en marquetería.",
  },
  {
    title: "Mueble bajo ranurado",
    category: "Placares y guardado",
    image: "mueble-ranurado",
    description: "Frentes ranurados y tapa de madera.",
  },
];
