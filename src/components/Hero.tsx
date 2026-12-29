import { ArrowRight } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-5xl md:text-7xl mb-6">
          Creando Excelencia en Madera
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-200">
          Carpintería familiar en Berazategui desde 1968. Muebles a medida, cocinas, placares y restauración.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToContact}
            className="bg-amber-700 text-white px-8 py-4 rounded-md hover:bg-amber-800 transition-colors flex items-center justify-center gap-2"
          >
            Pedir presupuesto
            <ArrowRight size={20} />
          </button>
          <button
            onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-white text-gray-900 px-8 py-4 rounded-md hover:bg-gray-100 transition-colors"
          >
            Ver trabajos
          </button>
        </div>
      </div>
    </section>
  );
}
