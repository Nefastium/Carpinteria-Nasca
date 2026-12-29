import { ChevronLeft, ChevronRight, Instagram, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { whatsappUrl } from "../contacto";
import { categories, projects } from "../trabajos";

const FIRST = 6;

export function Portfolio() {
  const [category, setCategory] = useState("Todos");
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Las flechas de la foto grande recorren todos los trabajos, aunque la grilla muestre los primeros.
  const matching = category === "Todos" ? projects : projects.filter((p) => p.category === category);
  const collapsed = category === "Todos" && !showAll;
  const visible = collapsed ? matching.slice(0, FIRST) : matching;
  const current = open === null ? null : matching[open];
  const details = [current?.date, current?.material, current?.size].filter(Boolean).join(" · ");

  const move = (step: number) =>
    setOpen((index) => (index === null ? null : (index + step + matching.length) % matching.length));

  const expand = () => {
    setShowAll(true);
    // El botón desaparece: el foco pasa a la primera foto nueva.
    requestAnimationFrame(() => {
      (gridRef.current?.children[FIRST] as HTMLElement | undefined)?.focus({ preventScroll: true });
    });
  };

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
    <section id="portfolio" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">Trabajos del taller</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Los más nuevos van primero. Tocá una foto para ver el detalle.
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

        <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {visible.map((project, index) => (
            <button
              key={project.image}
              type="button"
              onClick={() => setOpen(index)}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-500"
            >
              <div className="aspect-[3/4] lg:aspect-square overflow-hidden">
                <ImageWithFallback
                  src={`/images/${project.image}.webp`}
                  srcSet={`/images/${project.image}-480.webp 480w, /images/${project.image}.webp 900w`}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  loading="lazy"
                  alt={project.description}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-16 md:p-6 md:pt-20 text-white">
                {project.date && <p className="text-sm text-amber-200 mb-1">{project.date}</p>}
                <h3 className="text-base md:text-xl">{project.title}</h3>
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-6 mt-10">
          {collapsed && (
            <button
              type="button"
              onClick={expand}
              className="border border-amber-700 text-amber-800 px-8 py-3 rounded-md hover:bg-amber-50 transition-colors"
            >
              Ver los {matching.length} trabajos
            </button>
          )}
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
          <div className="text-white p-1 w-[94vw] max-w-2xl max-h-[96svh] overflow-y-auto">
            <img
              src={`/images/${current.image}.webp`}
              alt={current.title}
              className="max-w-full max-h-[56svh] object-contain rounded-lg mx-auto"
            />
            <div className="flex items-center justify-between gap-4 mt-4">
              <button type="button" onClick={() => move(-1)} aria-label="Trabajo anterior" className="p-3 rounded-full bg-white/10 hover:bg-white/25">
                <ChevronLeft size={24} />
              </button>
              <div className="text-center" aria-live="polite">
                <p className="font-semibold text-xl">{current.title}</p>
                {details && <p className="text-sm text-amber-200 mt-1">{details}</p>}
              </div>
              <button type="button" onClick={() => move(1)} aria-label="Trabajo siguiente" className="p-3 rounded-full bg-white/10 hover:bg-white/25">
                <ChevronRight size={24} />
              </button>
            </div>
            <p className="text-center text-gray-300 mt-3">{current.description}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-4">
              <a
                href={whatsappUrl(`Hola! Vi "${current.title}" en la página y quiero algo así.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-amber-700 hover:bg-amber-800 px-6 py-3 rounded-md transition-colors"
              >
                <FaWhatsapp size={20} />
                Quiero algo así
              </a>
              {current.instagram && (
                <a
                  href={current.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3 text-gray-200 hover:text-white"
                >
                  <Instagram size={20} />
                  Ver en Instagram
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Cerrar"
              className="fixed top-4 right-4 p-3 rounded-full bg-black/60 hover:bg-black/80"
            >
              <X size={24} />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
