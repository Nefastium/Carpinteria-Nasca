import { Phone, MapPin } from "lucide-react";
import { FaWhatsapp } from 'react-icons/fa';
import { useState } from "react";
import { MAPS_URL, whatsappUrl } from "../contacto";

const jobTypes = [
  "Cocina o alacena",
  "Placard",
  "Mesa, escritorio u otro mueble",
  "Restaurar o transformar un mueble",
  "Pérgola o estructura exterior",
  "Trabajo para un comercio",
  "Otro",
];

const fieldClass =
  "w-full px-4 py-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-700";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    size: "",
    area: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const details = [
      `*Trabajo:* ${formData.type}`,
      formData.size && `*Medidas:* ${formData.size}`,
      formData.area && `*Zona:* ${formData.area}`,
    ].filter(Boolean);
    const message = [
      `Hola! Soy ${formData.name}. Quiero pedir un presupuesto.`,
      "",
      ...details,
      "",
      formData.message,
    ].join("\n");

    window.open(whatsappUrl(message), "_blank", "noopener");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">Pedí tu presupuesto</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Contanos qué necesitás y te pasamos un presupuesto sin cargo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl mb-6 text-gray-900">Información de Contacto</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-amber-700" size={24} />
                </div>
                <div>
                  <h4 className="text-gray-900 mb-1">Número de Teléfono</h4>
                  <p className="text-gray-600">WhatsApp / Llamada</p>
                  <a href="tel:+541138427614" className="text-gray-600 hover:text-amber-700">011 3842-7614</a>
                  <p className="text-gray-600">Lunes a viernes: 8 a 12 h y 14 a 17 h</p>
                  <p className="text-gray-600">Sábados: 8 a 12 h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-amber-700" size={24} />
                </div>
                <div>
                  <h4 className="text-gray-900 mb-1">Ubicación</h4>
                  <p className="text-gray-600">Calle 127 N°840</p>
                  <p className="text-gray-600">Berazategui B1884, Bs As</p>
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:underline">
                    Cómo llegar
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Nombre *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="type" className="block text-gray-700 mb-2">
                  ¿Qué necesitás? *
                </label>
                <select id="type" name="type" value={formData.type} onChange={handleChange} required className={fieldClass}>
                  <option value="" disabled>
                    Elegí una opción
                  </option>
                  {jobTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="size" className="block text-gray-700 mb-2">
                    Medidas aproximadas
                  </label>
                  <input
                    type="text"
                    id="size"
                    name="size"
                    value={formData.size}
                    onChange={handleChange}
                    placeholder="Ej: 2 m de ancho x 2,40 m de alto"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="area" className="block text-gray-700 mb-2">
                    Barrio o localidad
                  </label>
                  <input
                    type="text"
                    id="area"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    placeholder="Ej: Berazategui centro"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2">
                  Contanos la idea *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className={fieldClass}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-700 text-white px-8 py-4 rounded-md hover:bg-amber-800 transition-colors flex items-center justify-center gap-2"
              >
                Enviar consulta por WhatsApp
                <FaWhatsapp className="text-white" size={24} />
              </button>
              <div className="text-sm text-gray-600 mt-2">
                Se abre WhatsApp con el mensaje armado. Si tenés fotos del lugar o del mueble, mandalas ahí mismo.
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
