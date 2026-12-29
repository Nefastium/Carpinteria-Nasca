const steps = [
  {
    title: "Nos contás tu idea",
    description: "Escribinos por WhatsApp. Si tenés una foto o las medidas aproximadas, mejor.",
  },
  {
    title: "Te pasamos el presupuesto",
    description: "Vemos juntos qué necesitás y te lo cotizamos sin cargo.",
  },
  {
    title: "Lo hacemos en el taller",
    description: "Fabricamos tu mueble a medida en nuestro taller de Berazategui.",
  },
  {
    title: "Lo recibís terminado",
    description: "Coordinamos la entrega con vos. Hacemos envíos a domicilio.",
  },
];

export function Pasos() {
  return (
    <section id="pasos" className="py-16 md:py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl mb-10 md:mb-14 text-center text-gray-900">Cómo trabajamos</h2>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex lg:flex-col gap-4">
              <span
                aria-hidden="true"
                className="w-12 h-12 shrink-0 rounded-full bg-amber-700 text-white text-xl font-semibold flex items-center justify-center"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl mb-2 text-gray-900">{step.title}</h3>
                <p className="text-gray-700">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
