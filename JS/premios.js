/* Lo que puede haber dentro de la caja. Cada dibujo se para sobre la repisa, en y = 150. */
const PREMIOS = [
  {
    nombre: "un gato dormido",
    dibujo: `
      <path d="M22 146C10 96 52 62 104 64c48 2 80 34 74 82Z" fill="#e58a3c"/>
      <path d="M96 66l-6 26M118 66l-2 27M140 74l-6 24" stroke="#be4f14" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M30 100l2-34 20 14q12-3 24 0l20-14 2 34c3 26-12 40-34 40s-37-14-34-40Z" fill="#f0a35e"/>
      <path d="M37 78l1 14 10-8ZM91 78l-1 14-10-8Z" fill="#be4f14"/>
      <path d="M42 108q6 6 12 0M74 108q6 6 12 0" stroke="#14213d" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M60 119h8l-4 5Z" fill="#14213d"/>
      <path d="M176 146c14-30-16-38-34-24s-46 18-74 14" stroke="#f0a35e" stroke-width="17" stroke-linecap="round" fill="none"/>
      <path d="M112 44h16l-16 18h16M138 16h20l-20 22h20" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  },
  {
    nombre: "una lulada bien fría",
    dibujo: `
      <path d="M118 62 138 6l18 5" stroke="#b02a3c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M58 40h84l-11 110H69Z" fill="#fff" opacity=".28"/>
      <path d="M62 62h76l-8.5 84H70.5Z" fill="#c9d64f"/>
      <path d="M62 62h76l-1.5 15q-19 9-37 0t-36 0Z" fill="#e2eb86"/>
      <rect x="74" y="50" width="24" height="24" rx="5" fill="#fff" opacity=".75" transform="rotate(-14 86 62)"/>
      <rect x="102" y="54" width="22" height="22" rx="5" fill="#fff" opacity=".6" transform="rotate(12 113 65)"/>
      <g fill="#17734a"><circle cx="84" cy="100" r="5"/><circle cx="106" cy="112" r="6"/><circle cx="92" cy="128" r="4.5"/><circle cx="117" cy="92" r="4"/></g>
      <circle cx="58" cy="44" r="21" fill="#f39a3a"/><circle cx="58" cy="44" r="15" fill="#dfe87c"/>
      <path d="M58 31v26M45 44h26M49 35l18 18M67 35 49 53" stroke="#17734a" stroke-width="2.5"/>`,
  },
  {
    nombre: "un trofeo por la paciencia",
    dibujo: `
      <path d="M62 30H34q-2 40 36 44M138 30h28q2 40-36 44" stroke="#e9b872" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M56 16h88q2 76-34 86v18h-20v-18Q54 92 56 16Z" fill="#ffd24a"/>
      <path d="M68 24h14q0 44 14 66Q66 74 68 24Z" fill="#fff" opacity=".5"/>
      <path d="M50 14h100" stroke="#e9b872" stroke-width="10" stroke-linecap="round"/>
      <path d="M76 118h48l8 14H68Z" fill="#e9b872"/><rect x="56" y="130" width="88" height="20" rx="4" fill="#14213d"/>
      <path d="m100 34 5 11 12 1.5-9 8 2.5 12-10.5-6-10.5 6 2.5-12-9-8 12-1.5Z" fill="#be4f14"/>`,
  },
  {
    nombre: "otra caja fuerte, más chiquita",
    dibujo: `
      <path d="M52 136h20v14H52ZM128 136h20v14h-20Z" fill="#14213d"/>
      <rect x="34" y="20" width="132" height="120" rx="14" fill="#2465ae"/><rect x="46" y="32" width="108" height="96" rx="8" fill="#3d80cb"/>
      <circle cx="100" cy="80" r="34" fill="#14213d"/><circle cx="100" cy="80" r="27" fill="none" stroke="#fff" stroke-width="7" pathLength="100" stroke-dasharray="2 8"/>
      <circle cx="100" cy="80" r="14" fill="#e9b872"/><path d="M100 42l6-9H94Z" fill="#e9b872"/>`,
  },
];
