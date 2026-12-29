import { Instagram } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

// Para sumar una novedad: agregá las fotos en public/images
// (nombre.webp de 900px de ancho y nombre-480.webp) y una entrada acá arriba de todo.
const news = [
  {
    date: "Diciembre 2026",
    title: "Alacena a medida",
    description: "Cuatro puertas y un estante abierto, con frentes lisos y tiradores metálicos.",
    image: "alacena",
    link: "https://www.instagram.com/p/Dgxc-HAG1ci/",
  },
  {
    date: "Junio 2026",
    title: "Escritorio con biblioteca",
    description: "Escritorio, cajonera y guardado superior en un solo mueble para renovar el espacio de trabajo.",
    image: "escritorio",
    link: "https://www.instagram.com/p/DaNu-SWg4_y/",
  },
  {
    date: "Marzo 2026",
    title: "Sillas de estilo",
    description: "Sillas de madera torneada con asiento y respaldo tapizados, terminadas con tachas.",
    image: "sillas-restauradas",
    link: "https://www.instagram.com/p/DV_G7h5jY4e/",
  },
];

export function Novedades() {
  return (
    <section id="novedades" className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">Novedades</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Lo último que salió del taller.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item) => (
            <article key={item.image} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
              <ImageWithFallback
                src={`/images/${item.image}.webp`}
                srcSet={`/images/${item.image}-480.webp 480w, /images/${item.image}.webp 900w`}
                sizes="(min-width: 768px) 33vw, 100vw"
                alt={item.title}
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
              <div className="p-6 flex flex-col flex-1 items-start">
                <p className="text-sm text-amber-700 mb-1">{item.date}</p>
                <h3 className="text-2xl mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:underline mt-auto">
                  Ver en Instagram
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.instagram.com/carpinteria_nasca_/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 text-lg"
          >
            <Instagram size={22} />
            Seguinos en @carpinteria_nasca_
          </a>
        </div>
      </div>
    </section>
  );
}
