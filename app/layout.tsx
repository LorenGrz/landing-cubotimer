import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Martian_Mono } from 'next/font/google';
import { KitMotion } from '@/components/KitMotion';
import { BASE, SITE_URL } from '@/lib/base';
import './globals.css';

// The app's own type: Martian Mono for the number and the scramble, Instrument Sans for text.
const martian = Martian_Mono({ variable: '--font-martian', subsets: ['latin'] });
const instrument = Instrument_Sans({ variable: '--font-instrument', subsets: ['latin'] });

const title = 'CuboTimer: timer de cubo Rubik de 2x2 a 7x7';
const description =
  'Timer de cubo Rubik para el celular y la compu: mantenés apretado medio segundo, soltás y arranca. Scramble, las caras del cubo mezclado y promedios ao5, ao12 y ao100. Anda sin internet.';
const shareImage = `${SITE_URL}og.jpg`;

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: `${BASE}/icon.svg`, apple: `${BASE}/icon-192.png` },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: 'Tres pantallas de CuboTimer: el tiempo en reposo, el número y las manos en verde listos para soltar, y la lista de tiempos.',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

export const viewport: Viewport = {
  themeColor: '#0d0d0f',
};

// The hero's words wait for motion.js instead of flashing (taste motion layer, hero entrance).
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
// The moment's CSS shows its finished state if its module never arrives.
const MOMENTS =
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-motion=""
      className={`${martian.variable} ${instrument.variable}`}
      // the head scripts and motion.js add classes to <html> before React hydrates
      suppressHydrationWarning
    >
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <link rel="stylesheet" href={`${BASE}/assets/motion/motion.css`} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
      </head>
      <body className="bg-fondo font-sans text-texto antialiased">
        {children}
        <KitMotion />
      </body>
    </html>
  );
}
