import { CheckCircle } from "lucide-react";

// Cuando haya una foto de la familia en el taller, guardala en public/images
// y cambiá estos dos datos.
const photo = {
  src: "/images/gabinete.webp",
  alt: "Secreter con marquetería dentro del taller de Carpintería Nasca",
};

const facts = [
  { value: "1968", label: "el año en que empezamos" },
  { value: "+1000", label: "trabajos terminados" },
  { value: "4,9", label: "de 5 en Google" },
];

const promises = ["Garantía de calidad", "Presupuesto sin cargo", "Envíos a domicilio"];

export function About() {
  return (
    <section id="about" className="py-16 md:py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className="w-full aspect-[4/3] lg:aspect-[5/4] object-cover rounded-lg shadow-lg"
        />

        <div>
          <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">Una familia de ebanistas</h2>
          <p className="text-lg text-gray-700 mb-4">
            Venimos de la ebanistería y trabajamos la madera en Berazategui desde 1968. Hoy en el taller siguen Adrián y su familia, con el
            mismo oficio que pasó de padres a hijos.
          </p>
          <p className="text-lg text-gray-700 mb-8">
            Nos contás qué necesitás, lo pensamos con vos y lo hacemos a medida.
          </p>

          <dl className="grid grid-cols-3 gap-4 border-y border-amber-200 py-6 mb-8">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end">
                <dt className="text-sm sm:text-base text-gray-600">{fact.label}</dt>
                <dd className="font-semibold text-3xl sm:text-4xl text-amber-800">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-2 text-gray-700">
                <CheckCircle className="text-amber-700" size={20} />
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
