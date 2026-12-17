# landing-cubotimer

Landing estática de portfolio para [CuboTimer](https://github.com/LorenGrz/CuboTimer): un timer de cubo
Rubik minimalista de 2x2 a 7x7. Se mantiene apretado medio segundo, se suelta y arranca; trae el scramble,
las caras del cubo mezclado y los promedios ao5, ao12 y ao100. Anda sin internet.

No tiene servidor ni lógica propia: muestra capturas reales del timer y enlaza a la app y al repositorio.

- App: https://lorengrz.github.io/CuboTimer/
- Landing en vivo: https://lorengrz.github.io/landing-cubotimer/

## Stack

- Next.js 16 (App Router, `output: 'export'`)
- Tailwind CSS 3, TypeScript
- La capa de movimiento de taste (`public/assets/motion`) y un momento (`public/assets/moments`)
- npm, Node 22

## Comandos

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera ./out
npm run lint    # ESLint con eslint-config-next
```

Se despliega a GitHub Pages con GitHub Actions en cada push a `master`.
