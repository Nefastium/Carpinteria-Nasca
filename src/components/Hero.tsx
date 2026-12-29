import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] pt-24 pb-24 flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/taller-movil.webp" />
          <img
            src="/images/taller.webp"
            alt="Mesa de madera recién terminada en el taller de Carpintería Nasca"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-4xl md:text-6xl leading-tight md:leading-tight mb-6">
          Muebles a medida en Berazategui, hechos en familia desde 1968
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-200">
          Cocinas, placares, mesas y restauración. Contanos tu idea y te pasamos un presupuesto sin cargo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-amber-700 text-white px-8 py-4 rounded-md hover:bg-amber-800 transition-colors flex items-center justify-center gap-2"
          >
            Pedir presupuesto
            <ArrowRight size={20} />
          </a>
          <a href="#portfolio" className="bg-white text-gray-900 px-8 py-4 rounded-md hover:bg-gray-100 transition-colors">
            Ver trabajos
          </a>
        </div>
      </div>
    </section>
  );
}
