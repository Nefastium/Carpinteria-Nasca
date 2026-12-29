import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const categories = ["Todos", "Cocinas", "Placares y guardado", "Mesas y escritorios", "Muebles de estilo", "Estructuras"];

const projects = [
  { title: "Vitrina de roble", category: "Muebles de estilo", image: "vitrina-roble" },
  { title: "Vinoteca a medida", category: "Placares y guardado", image: "vinoteca" },
  { title: "Puente de jardín", category: "Estructuras", image: "exterior" },
  { title: "Cocina con isla", category: "Cocinas", image: "cocina" },
  { title: "Placard de puertas corredizas", category: "Placares y guardado", image: "placard-corredizo" },
  { title: "Divisor curvo de madera", category: "Estructuras", image: "divisor-madera" },
  { title: "Mesa de madera y hierro", category: "Mesas y escritorios", image: "mesa" },
  { title: "Tocador con espejo y banqueta", category: "Muebles de estilo", image: "personalizados" },
  { title: "Cocina en L", category: "Cocinas", image: "renovacion" },
  { title: "Escritorio con cajonera", category: "Mesas y escritorios", image: "escritorio" },
  { title: "Secreter con marquetería", category: "Muebles de estilo", image: "gabinete" },
  { title: "Mueble bajo ranurado", category: "Placares y guardado", image: "mueble-ranurado" },
];

export function Portfolio() {
  const [category, setCategory] = useState("Todos");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = category === "Todos" ? projects : projects.filter((p) => p.category === category);
  const current = open === null ? null : visible[open];

  const move = (step: number) =>
    setOpen((index) => (index === null ? null : (index + step + visible.length) % visible.length));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
    document.body.style.overflow = open === null ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">Nuestro Portafolio</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trabajos que salieron del taller. Tocá una foto para verla en grande.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Filtrar trabajos">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={`px-4 py-2 rounded-full transition-colors ${
                category === name ? "bg-amber-700 text-white" : "bg-gray-100 text-gray-700 hover:bg-amber-100"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {visible.map((project, index) => (
            <button
              key={project.image}
              type="button"
              onClick={() => setOpen(index)}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-500"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <ImageWithFallback
                  src={`/images/${project.image}.webp`}
                  srcSet={`/images/${project.image}-480.webp 480w, /images/${project.image}.webp 900w`}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  loading="lazy"
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-16 md:p-6 md:pt-20 text-white">
                <h3 className="text-base md:text-2xl">{project.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current?.title}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        className="m-auto bg-transparent p-0 max-w-none max-h-none backdrop:bg-black/95"
      >
        {current && (
          <div className="text-white p-1">
            <img
              src={`/images/${current.image}.webp`}
              alt={current.title}
              className="max-w-[94vw] max-h-[78vh] object-contain rounded-lg mx-auto"
            />
            <div className="flex items-center justify-between gap-4 mt-4">
              <button type="button" onClick={() => move(-1)} aria-label="Foto anterior" className="p-3 rounded-full bg-white/10 hover:bg-white/25">
                <ChevronLeft size={24} />
              </button>
              <p className="text-lg text-center" aria-live="polite">
                {current.title}
              </p>
              <button type="button" onClick={() => move(1)} aria-label="Foto siguiente" className="p-3 rounded-full bg-white/10 hover:bg-white/25">
                <ChevronRight size={24} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Cerrar"
              className="fixed top-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/25"
            >
              <X size={24} />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
