'use client';

import { useEffect } from 'react';
import { BASE } from '@/lib/base';

// The taste kit's motion layer (hero entrance, hover and press) and the moments loader change
// the DOM (word masks in the h1, the moment's stage). They load only after React hydrated the
// page, so the server HTML and React's tree still match when hydration runs.
const SCRIPTS = ['/assets/motion/motion.js', '/assets/moments/moments.js'];

export function KitMotion() {
  useEffect(() => {
    for (const path of SCRIPTS) {
      const src = `${BASE}${path}`;
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement('script');
      script.type = 'module';
      script.src = src;
      document.body.append(script);
    }
  }, []);
  return null;
}
