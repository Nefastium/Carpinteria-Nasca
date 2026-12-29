import { Facebook, Instagram } from "lucide-react";
import { useSyncExternalStore } from "react";
import { MAPS_URL } from "../contacto";
import { sections } from "../secciones";

export function Footer() {
  // El año se completa en el navegador: el HTML se genera al compilar y podría quedar viejo.
  const currentYear = useSyncExternalStore(() => () => {}, () => String(new Date().getFullYear()), () => "");

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <img src="/images/logo.webp" width={128} height={128} alt="Carpintería Nasca" className="h-10 w-10 mr-3 invert" />
            <h3 className="font-display font-normal text-2xl text-amber-500 mb-4">Carpintería Nasca</h3>
            <p className="text-gray-400 mb-4">
              Muebles a medida y restauración en Berazategui, desde 1968.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/p/Carpinter%C3%ADa-Nasca-100063639245024/?locale=es_LA" aria-label="Facebook" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/carpinteria_nasca_/" aria-label="Instagram" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white mb-4">En esta página</h4>
            <ul className="space-y-2">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="hover:text-amber-500 transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Contacto</h4>
            <ul className="space-y-2">
              <li>
                <a href="tel:+541138427614" className="hover:text-amber-500 transition-colors">011 3842-7614</a>
              </li>
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">
                  Calle 127 N°840, Berazategui
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} Carpintería Nasca. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
