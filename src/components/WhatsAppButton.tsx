import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../contacto";

export function WhatsAppButton() {
  const [atContact, setAtContact] = useState(false);

  // Se esconde sobre el formulario, que ya tiene su propio botón.
  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={whatsappUrl("Hola! Vi la página de Carpintería Nasca y quiero hacer una consulta.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-[#128C7E] text-white p-4 sm:px-5 rounded-full shadow-lg hover:bg-[#0e7267] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E] transition-all ${
        atContact ? "opacity-0 invisible" : "opacity-100"
      }`}
    >
      <FaWhatsapp size={26} />
      <span className="hidden sm:inline">Escribinos</span>
    </a>
  );
}
