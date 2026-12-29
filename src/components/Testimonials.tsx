import { Star } from "lucide-react";
import { MAPS_URL } from "../contacto";

// Solo opiniones reales de clientes, copiadas tal cual de Google.
const testimonials = [
  {
    name: "Guillermo Moreira",
    content: "Si tuviese 10 estrellas, se lo pondría. Adrián, y su flia son carpinteros de los que no hay. Verdaderos artesanos apasionados por su trabajo. Atentos, diligentes, rápidos y en precio.",
  },
  {
    name: "Nicolas Guido Di Nucci",
    content: "Excelentes profesionales en su oficio, tanto padre como hijos unos capos Flia. NASCA! Hicimos todos los muebles de casa y negocio a medida, no le pongo 10 estrellas porque solo me deja 5 la app.!",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">Lo que dicen los clientes</h2>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-2 px-5 py-2 rounded-full bg-amber-50 text-gray-900 hover:bg-amber-100 transition-colors"
          >
            <Star className="text-amber-500 fill-amber-500" size={20} />
            4,9 de 5 en Google · 16 opiniones
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="bg-gray-50 p-6 md:p-8 rounded-lg shadow-md flex flex-col">
              <div className="flex gap-1 mb-4" role="img" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="text-amber-500 fill-amber-500" size={20} />
                ))}
              </div>
              <blockquote className="text-lg text-gray-700 mb-6">“{testimonial.content}”</blockquote>
              <figcaption className="mt-auto">
                <div className="text-gray-900">{testimonial.name}</div>
                <div className="text-gray-600 text-sm">Opinión en Google</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
