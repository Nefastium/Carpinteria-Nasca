import { MoveHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { VitrinaScene } from "../three/vitrina";
import { whatsappUrl } from "../contacto";

export function Transformacion() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<VitrinaScene | null>(null);
  const introRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  const apply = (value: number) => {
    setProgress(value);
    sceneRef.current?.setProgress(value);
  };

  const choose = (value: number) => {
    cancelAnimationFrame(introRef.current);
    apply(value);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let requested = false;
    let introPlayed = false;
    let visible = false;

    // La primera vez que se ve, el ropero se transforma solo.
    const intro = () => {
      if (introPlayed || !visible || !sceneRef.current) return;
      introPlayed = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setProgress(0.5);
        sceneRef.current.setProgress(0.5);
        return;
      }
      const start = performance.now() + 1100;
      const step = (now: number) => {
        const t = Math.min(Math.max((now - start) / 5200, 0), 1);
        const eased = t * t * (3 - 2 * t);
        setProgress(eased);
        sceneRef.current?.setProgress(eased);
        if (t < 1) introRef.current = requestAnimationFrame(step);
      };
      introRef.current = requestAnimationFrame(step);
    };

    // El 3D se descarga recién cuando la sección está cerca.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || requested) return;
        requested = true;
        import("../three/vitrina")
          .then(({ createVitrina }) => createVitrina(canvas))
          .then((vitrina) => {
            if (cancelled) {
              vitrina.dispose();
              return;
            }
            sceneRef.current = vitrina;
            sceneRef.current.setVisible(visible);
            setStatus("ready");
            intro();
          })
          .catch(() => {
            if (cancelled) return;
            setStatus("failed");
            setProgress(0.5);
          });
      },
      { rootMargin: "500px" },
    );
    const inView = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sceneRef.current?.setVisible(visible);
        intro();
      },
      { threshold: 0.45 },
    );
    near.observe(canvas);
    inView.observe(canvas);

    return () => {
      cancelled = true;
      cancelAnimationFrame(introRef.current);
      near.disconnect();
      inView.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  return (
    <section id="transformacion" className="py-16 md:py-20 bg-stone-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          {/* El alto se ajusta a la pantalla para que el mueble y la barra entren enteros */}
          <div className="max-w-[clamp(16rem,calc((100svh-16rem)*0.75),34rem)] mx-auto">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-stone-800">
              {status === "failed" ? (
                <>
                  <img src="/images/ropero-despues.webp" alt="Vitrina de roble terminada" className="absolute inset-0 w-full h-full" />
                  <img
                    src="/images/ropero-antes.webp"
                    alt="Recreación del ropero original"
                    className="absolute inset-0 w-full h-full"
                    style={{ clipPath: `inset(0 0 0 ${progress * 100}%)` }}
                  />
                </>
              ) : (
                <canvas
                  ref={canvasRef}
                  role="img"
                  aria-label="Un ropero de roble que se convierte en la vitrina de la foto real"
                  className={`absolute inset-0 w-full h-full touch-pan-y cursor-grab active:cursor-grabbing transition-opacity duration-700 ${
                    status === "ready" ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}
              {status === "loading" && (
                <p className="absolute inset-0 flex items-center justify-center text-stone-300">Preparando el mueble…</p>
              )}
              <p className="absolute left-3 bottom-3 px-3 py-1 rounded-full bg-black/60 text-sm pointer-events-none">
                {progress >= 0.99 ? "Foto real del trabajo" : "Recreación del ropero"}
              </p>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <button type="button" onClick={() => choose(0)} className="py-2 text-stone-200 hover:text-white">
                Ropero
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.005}
                value={progress}
                onChange={(e) => choose(Number(e.target.value))}
                aria-label="Transformar el ropero en vitrina"
                aria-valuetext={`${Math.round(progress * 100)}% vitrina`}
                className="flex-1 h-8 accent-amber-500 cursor-ew-resize"
              />
              <button type="button" onClick={() => choose(1)} className="py-2 text-amber-400 hover:text-amber-300">
                Vitrina
              </button>
            </div>
            <p className="flex items-center justify-center gap-2 text-sm text-stone-400 mt-2">
              <MoveHorizontal size={16} />
              Mové la barra para transformarlo y arrastrá la imagen para ver la profundidad
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl mb-6">Esta vitrina era un ropero</h2>
          <p className="text-lg text-stone-300 mb-8">
            Le pusimos puertas vidriadas, estantes de vidrio y un espacio para los vinos. Si tenés un mueble que ya no usás,
            quizás no haga falta cambiarlo: lo remodelamos para que lo sigas disfrutando.
          </p>
          <p className="text-stone-400 mb-8">
            La vitrina es la foto del trabajo real, de diciembre de 2026. El ropero es una recreación hecha a partir de esa
            misma foto.
          </p>
          <a
            href={whatsappUrl("Hola! Tengo un mueble que me gustaría transformar. ¿Les puedo mandar una foto?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-amber-700 text-white px-6 py-4 rounded-md hover:bg-amber-800 transition-colors"
          >
            Mandar foto de mi mueble
          </a>
        </div>
      </div>
    </section>
  );
}
