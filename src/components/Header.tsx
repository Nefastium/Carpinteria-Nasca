import { Menu, X } from "lucide-react";
import { useState } from "react";
import { sections } from "../secciones";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[4.5rem]">
          <a href="#home" onClick={() => setMobileMenuOpen(false)} className="flex items-center">
            <img src="/images/logo.webp" width={128} height={128} alt="" className="h-10 w-10 mr-3" />
            <span className="font-display text-xl sm:text-2xl text-amber-800">Carpintería Nasca</span>
          </a>

          <nav aria-label="Principal" className="hidden lg:flex space-x-8">
            {sections.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className="text-gray-700 hover:text-amber-700 transition-colors">
                {label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="hidden lg:block bg-amber-700 text-white px-6 py-2 rounded-md hover:bg-amber-800 transition-colors">
            Pedir presupuesto
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden text-gray-700 p-2 -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav aria-label="Principal" className="lg:hidden pb-4 flex flex-col">
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-gray-700 hover:text-amber-700 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
