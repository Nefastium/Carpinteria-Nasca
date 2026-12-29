import { FaWhatsapp } from "react-icons/fa";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { whatsappUrl } from "../contacto";

const services = [
  {
    title: "Cocinas y alacenas",
    description: "Bajo mesada, alacenas e islas pensadas para tu espacio y tu forma de cocinar.",
    image: "renovacion",
    alt: "Cocina en L con cajones y alacenas de vidrio",
    message: "Hola! Quiero consultar por una cocina o alacena a medida.",
  },
  {
    title: "Placares y guardado",
    description: "Placares, vinotecas y muebles que aprovechan la pared de punta a punta.",
    image: "placard-corredizo",
    alt: "Placard de madera con puertas corredizas",
    message: "Hola! Quiero consultar por un placard o mueble de guardado a medida.",
  },
  {
    title: "Muebles a medida",
    description: "Mesas, escritorios, tocadores: traenos una idea o una foto y la hacemos.",
    image: "personalizados",
    alt: "Tocador de estilo con espejo y banqueta",
    message: "Hola! Quiero consultar por un mueble a medida.",
  },
  {
    title: "Restauración y transformación",
    description: "Arreglamos los muebles que querés conservar y les damos otro uso a los que ya no usás.",
    image: "vitrina-roble",
    alt: "Vitrina de roble hecha a partir de un ropero",
    message: "Hola! Tengo un mueble que quiero restaurar o transformar.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">Qué hacemos</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Para tu casa o tu negocio, siempre a medida.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service) => (
            <article key={service.image} className="bg-white rounded-lg shadow-md overflow-hidden flex sm:flex-col">
              <ImageWithFallback
                src={`/images/${service.image}.webp`}
                srcSet={`/images/${service.image}-480.webp 480w, /images/${service.image}.webp 900w`}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 35vw"
                alt={service.alt}
                loading="lazy"
                className="w-[35%] sm:w-full sm:aspect-[4/3] object-cover shrink-0"
              />
              <div className="p-4 sm:p-6 flex flex-col flex-1 items-start">
                <h3 className="text-xl mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mb-3">{service.description}</p>
                <a
                  href={whatsappUrl(service.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Consultar por ${service.title.toLowerCase()} en WhatsApp`}
                  className="mt-auto inline-flex items-center gap-2 py-2 text-amber-700 hover:text-amber-900"
                >
                  <FaWhatsapp size={20} />
                  Consultar
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-gray-600 mt-8">
          También hacemos pérgolas, puentes y otras estructuras de madera para exterior.
        </p>
      </div>
    </section>
  );
}
