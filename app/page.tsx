import type { CSSProperties } from 'react';
import Image from 'next/image';
import { PhoneShot } from '@/components/PhoneShot';
import { APP_URL, BASE, PORTFOLIO_URL, REPO_URL } from '@/lib/base';

const STEPS = [
  {
    title: 'Mezclá con el scramble',
    body: 'Seguís los giros de arriba. La cruz de abajo muestra cómo tiene que quedar el cubo.',
  },
  {
    title: 'Apretá medio segundo',
    body: 'Las manos y el número se ponen rojos y pasan a verde: ahí podés soltar.',
  },
  {
    title: 'Soltá y resolvé',
    body: 'Queda solo el número. Una tecla o un toque lo frena y guarda el tiempo.',
  },
];

const FEATURES = [
  {
    title: 'Promedios ao5, ao12 y ao100',
    body: 'Con la regla de la WCA: el actual y el mejor de cada uno, con +2 y DNF.',
  },
  {
    title: 'Una lista por cubo, de 2x2 a 7x7',
    body: 'Cada tamaño guarda sus tiempos, y su scramble tiene el largo justo.',
  },
  {
    title: 'Inspección de 15 segundos',
    body: 'Opcional: se pone naranja a los 8 y roja a los 12.',
  },
  {
    title: 'La notación del cubo, dibujada',
    body: 'Las seis caras y cada tipo de giro sobre la cruz del cubo.',
  },
];

/** Screens per section at 1440x900 (--h) and on a phone (--hm). */
const screens = (h: number, hm = h) => ({ '--h': h, '--hm': hm }) as CSSProperties;

const H2 = 'font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-tight tracking-tight';

function OpenButton() {
  return (
    <a href={APP_URL} className="btn btn--primary">
      Abrir el timer
    </a>
  );
}

type StageProps = {
  /** the panel's ground: the card colour, or the page ground where the section is already the card colour */
  ground?: 'card' | 'page';
  file: string;
  alt: string;
  className?: string;
  priority?: boolean;
  small?: boolean;
  /** on a phone the panel fills the rest of the section, the screenshot centred in it */
  fill?: boolean;
};

/** The right half of a split: one screenshot centred on a panel that spans the column. */
function Stage({
  file,
  alt,
  className = '',
  priority = false,
  small = false,
  fill = false,
  ground = 'card',
}: StageProps) {
  return (
    <div
      className={`flex justify-center overflow-hidden rounded-3xl border border-[var(--line)] ${ground === 'page' ? 'bg-fondo' : 'bg-[var(--card)]'} px-6 ${fill ? 'items-center py-8' : 'pt-8'} lg:col-span-6 lg:col-start-7 ${small ? 'lg:h-[520px]' : 'lg:h-[620px]'} lg:items-center lg:py-8 ${className}`}
    >
      <PhoneShot
        file={file}
        alt={alt}
        priority={priority}
        className={`w-[240px] shrink-0 ${fill ? 'self-center' : 'self-start'} lg:self-center ${small ? 'lg:w-[212px]' : 'lg:w-[256px]'}`}
      />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav absolute inset-x-0 top-0 z-10">
        <div className="wrap flex items-center justify-between gap-4 py-5">
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <span className="flex items-center gap-3 font-display text-lg">
            <Image src={`${BASE}/icon.svg`} alt="" width={36} height={36} className="rounded-lg" />
            <span className="hidden sm:inline">CuboTimer</span>
          </span>
          <OpenButton />
        </div>
      </header>

      <main id="contenido">
        {/* Hero: the name, the pitch, the main action and the app itself.
            On a phone the screenshot fills what the words leave and is cut at the panel's foot. */}
        <section
          className="hero relative flex min-h-[100svh] flex-col pb-8 pt-24 lg:pb-16 lg:pt-32"
          style={screens(1)}
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap flex min-h-0 flex-1 flex-col">
            <div className="hero-text flex min-h-0 flex-1 flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
              <div className="flex flex-col items-start gap-6 lg:col-span-6">
                <h1
                  id="hero-h"
                  className="font-display text-[clamp(2.1rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-tight"
                >
                  Timer de cubo Rubik, <span className="text-verde">de 2x2 a 7x7</span>
                </h1>
                <p className="max-w-xl text-lg leading-relaxed text-texto/80">
                  Mantenés apretado medio segundo, soltás y arranca. Trae el scramble, las caras del cubo
                  mezclado y tus promedios ao5, ao12 y ao100.
                </p>
                <OpenButton />
                <p className="text-sm text-texto/80">
                  Anda en el celular y en la compu, también sin internet.
                </p>
              </div>
              <Stage
                file="idle.webp"
                alt="CuboTimer en un 3x3: el scramble arriba, 12.41 en el centro con las manos debajo, la cruz del cubo mezclado y single, ao5 y ao12 abajo."
                className="hero__media min-h-[180px] grow basis-0 lg:grow-0 lg:basis-auto"
                priority
              />
            </div>
          </div>
        </section>

        {/* How a solve goes */}
        <section id="como-se-usa" className="section bg-mesa" style={screens(1)}>
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-x-6">
            <div className="lg:col-span-6">
              <h2 className={H2}>Un tiempo en 3 pasos</h2>
              <p className="mt-4 max-w-xl text-lg text-texto/80">
                Sin cuenta: abrís el link y tus tiempos quedan guardados en el dispositivo.
              </p>
              <ol className="mt-10 flex flex-col gap-8">
                {STEPS.map((step, i) => (
                  <li key={step.title}>
                    <h3 className="text-lg font-semibold">
                      <span className="mr-3 font-display text-verde">{i + 1}</span>
                      {step.title}
                    </h3>
                    <p className="mt-1 text-texto/80">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <Stage
              ground="page"
              file="ready.webp"
              alt="El timer mientras se mantiene apretado: todo lo demás desapareció y el 0.00 y las dos manos están en verde, listos para soltar."
            />
          </div>
        </section>

        {/* The dealt moment: one statement that lights up word by word */}
        <section
          id="foco"
          className="section statement"
          style={screens(1)}
          data-moment="word-highlight"
          aria-label="Foco"
        >
          <div className="wrap">
            <p className="mo-wh__text">
              Mientras corre, la pantalla muestra <strong>un solo número</strong>. Al frenar, todo vuelve a su
              lugar.
            </p>
          </div>
        </section>

        {/* Features, on the app's Claro theme */}
        <section id="funciones" className="section ground-claro" style={screens(1, 2)}>
          <div className="wrap flex flex-1 flex-col gap-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
            <div className="lg:col-span-6">
              <h2 className={H2}>Lo que trae el timer</h2>
              <p className="mt-4 max-w-xl text-lg text-claro-texto/85">
                Casi sin texto en pantalla: el estado se lee por el color y el tamaño del número.
              </p>
              <ul className="mt-10 flex flex-col gap-6">
                {FEATURES.map((f) => (
                  <li key={f.title}>
                    <h3 className="text-lg font-semibold leading-snug">{f.title}</h3>
                    <p className="mt-1 text-claro-texto/85">{f.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Stage
              className="grow lg:grow-0"
              fill
              file="light.webp"
              alt="El timer en el tema Claro: 12.99 en el centro, la cruz del cubo mezclado y single 12.99, ao5 12.95 abajo."
            />
          </div>
        </section>

        {/* Screenshots: one on a phone, three in a row from a tablet up */}
        <section id="capturas" className="section" style={screens(1)}>
          <div className="wrap">
            <h2 className={H2}>Capturas del timer</h2>
            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:justify-between">
              <PhoneShot
                file="times.webp"
                alt="La hoja Tiempos: single, ao5, ao12 y ao100 con su actual y su mejor, la media de 13 tiempos y la lista del más nuevo al más viejo."
                className="w-full sm:w-[30%] lg:w-[270px]"
              />
              <PhoneShot
                file="notation.webp"
                alt="La hoja Notación: las seis caras con sus colores y los giros R, R', R2 y Rw, cada uno dibujado sobre la cruz del cubo."
                className="hidden sm:block sm:w-[30%] lg:w-[270px]"
              />
              <PhoneShot
                file="big.webp"
                alt="El timer en un 7x7: un scramble de 100 movimientos con giros de dos y tres capas, y la cruz con las caras de 7 por 7."
                className="hidden sm:block sm:w-[30%] lg:w-[270px]"
              />
            </div>
          </div>
        </section>
      </main>

      {/* The close and the footer, one last screen */}
      <footer className="footer closing section bg-mesa" style={screens(1)} aria-labelledby="close-h">
        <div className="wrap flex flex-1 flex-col justify-between gap-16">
          <div className="closing__cta grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-x-6">
            <div className="lg:col-span-6">
              <h2 id="close-h" className={`max-w-3xl ${H2}`}>
                Tomá tu próximo tiempo en el timer
              </h2>
              <p className="mt-4 max-w-xl text-lg text-texto/80">
                Abrís el link y empezás, sin cuenta ni tienda de apps. Para tenerlo a mano, instalalo desde la
                configuración.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <OpenButton />
                <a href={REPO_URL} className="btn btn--secondary">
                  Ver el código
                </a>
              </div>
            </div>
            <Stage
              ground="page"
              file="running.webp"
              alt="El timer corriendo: la pantalla negra muestra solo 3.51 en grande."
              small
            />
          </div>
          <div className="closing__links flex flex-col gap-4 border-t border-veta pt-8 text-sm text-texto/80 sm:flex-row sm:items-center sm:justify-between">
            <p>Proyecto de portfolio de Lorenzo Graizzaro.</p>
            <a href={PORTFOLIO_URL} className="btn btn--secondary self-start sm:self-auto">
              Ver el portfolio
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
