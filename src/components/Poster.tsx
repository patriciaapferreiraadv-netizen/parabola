import { useId } from 'react'
import type { Cena } from '../types'

const fig = (x: number, y: number, s: number, c: string) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="-30" r="7"/><path d="M-9 -20 Q0 -24 9 -20 L11 6 L-11 6Z"/></g>`

function aleatorio(semente: number) {
  let s = semente
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

/** Desenha a cena ilustrada (amanhecer/entardecer) de um filme ou série. */
export function desenharCena(cena: Cena, id: string) {
  const [a, b, g, l] = cena.paleta
  const i = id.replace(/[^a-z0-9]/gi, '')
  let x = ''
  const ceu = `<defs><linearGradient id="s${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset=".75" stop-color="${a}"/></linearGradient><radialGradient id="g${i}"><stop offset="0" stop-color="${l}"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient></defs><rect width="300" height="400" fill="url(#s${i})"/>`
  const sol = (cx: number, cy: number, r: number) => `<circle cx="${cx}" cy="${cy}" r="${r * 3}" fill="url(#g${i})" opacity=".55"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${l}"/>`
  const longe = `<path d="M0 255 Q80 225 160 245 T300 235 V400 H0Z" fill="${b}" opacity=".55"/>`
  switch (cena.tipo) {
    case 'casa':
      x = sol(210, 215, 26) + longe + `<path d="M0 300 Q120 250 300 285 V400 H0Z" fill="${g}"/><g transform="translate(90 222)"><rect width="70" height="50" fill="${g}"/><path d="M-8 2 L35 -28 L78 2Z" fill="${g}"/><rect x="40" y="16" width="16" height="16" fill="${l}"/><rect x="12" y="20" width="14" height="30" fill="${l}" opacity=".85"/></g>` + fig(230, 330, 1.1, g)
      break
    case 'estrada':
      x = sol(150, 232, 30) + longe + `<path d="M0 262 H300 V400 H0Z" fill="${g}"/><path d="M140 262 L160 262 L250 400 L50 400Z" fill="${b}" opacity=".7"/><path d="M149 270 L151 270 L154 400 L146 400Z" fill="${l}" opacity=".5"/>` + fig(128, 350, 1.3, '#120c10') + fig(168, 352, 1.3, '#120c10') + fig(150, 300, 0.7, '#120c10')
      break
    case 'mar':
      x = sol(80, 120, 18) + `<path d="M0 250 Q75 230 150 250 T300 250 V400 H0Z" fill="${b}"/>`
      for (let k = 0; k < 5; k++) x += `<path d="M0 ${270 + k * 28} Q37 ${258 + k * 28} 75 ${270 + k * 28} T150 ${270 + k * 28} T225 ${270 + k * 28} T300 ${270 + k * 28}" stroke="${l}" stroke-opacity="${0.15 + k * 0.08}" stroke-width="2" fill="none"/>`
      x += `<g transform="translate(150 262) rotate(-8)"><path d="M-50 0 H50 L36 22 H-36Z" fill="${g}"/><path d="M0 0 V-80 L40 -6Z" fill="${l}" opacity=".9"/><path d="M-4 -4 V-66 L-34 -6Z" fill="${l}" opacity=".6"/></g>`
      break
    case 'poco':
      x = sol(230, 110, 24) + longe + `<path d="M0 290 Q150 270 300 295 V400 H0Z" fill="${g}"/><g transform="translate(150 290)"><rect x="-50" y="-40" width="100" height="40" fill="${b}"/><ellipse cx="0" cy="-40" rx="50" ry="10" fill="${l}" opacity=".55"/><rect x="-46" y="-120" width="7" height="80" fill="${g}"/><rect x="39" y="-120" width="7" height="80" fill="${g}"/><path d="M-56 -120 Q0 -145 56 -120" stroke="${g}" stroke-width="8" fill="none"/><path d="M0 -128 V-75" stroke="${g}" stroke-width="2"/><rect x="-8" y="-78" width="16" height="14" fill="${g}"/></g>` + fig(70, 335, 1.2, '#1a0f0c') + fig(240, 330, 1.2, '#1a0f0c')
      break
    case 'cidade': {
      x = `<circle cx="220" cy="80" r="18" fill="${l}" opacity=".9"/>`
      const r = aleatorio(7)
      for (let k = 0; k < 9; k++) {
        const w = 26 + r() * 16, h = 110 + r() * 150, X = k * 34 - 6
        x += `<rect x="${X}" y="${400 - h}" width="${w}" height="${h}" fill="${k % 2 ? g : b}"/>`
        for (let yy = 400 - h + 12; yy < 390; yy += 16) for (let xx = X + 5; xx < X + w - 6; xx += 9) if (r() < 0.22) x += `<rect x="${xx}" y="${yy}" width="5" height="7" fill="${l}" opacity="${0.5 + r() * 0.5}"/>`
      }
      break
    }
    case 'campo': {
      x = sol(150, 200, 34) + longe + `<path d="M0 260 H300 V400 H0Z" fill="${g}"/>`
      const r = aleatorio(3)
      for (let k = 0; k < 70; k++) {
        const X = r() * 300, Y = 270 + r() * 130, h = 30 + (Y - 270) * 0.35
        x += `<path d="M${X} ${Y} q3 ${-h / 2} 0 ${-h}" stroke="${a}" stroke-width="1.6" fill="none"/><ellipse cx="${X}" cy="${Y - h}" rx="2.6" ry="7" fill="${l}" opacity=".8"/>`
      }
      x += fig(225, 300, 0.9, '#1a120a')
      break
    }
    case 'arvore':
      x = `<circle cx="70" cy="90" r="14" fill="${l}" opacity=".85"/>` + longe + `<path d="M0 300 Q150 280 300 300 V400 H0Z" fill="${g}"/><path d="M150 300 C140 260 165 240 150 200 M150 240 C175 225 185 215 195 195 M152 225 C130 210 120 200 112 185" stroke="${g}" stroke-width="12" fill="none" stroke-linecap="round"/>`
      for (const [cx, cy, rr] of [[150, 180, 40], [115, 175, 28], [195, 178, 30], [170, 150, 26], [130, 148, 24]]) x += `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${b}"/><circle cx="${cx - 6}" cy="${cy - 6}" r="${rr * 0.6}" fill="${a}" opacity=".35"/>`
      x += `<g transform="translate(105 322)" fill="${l}"><circle cx="0" cy="-16" r="6"/><path d="M-12 6 Q-10 -10 0 -10 Q10 -10 12 6Z"/></g>`
      break
    case 'montanha':
      x = sol(150, 170, 30) + `<path d="M-20 400 L90 190 L140 260 L200 160 L320 400Z" fill="${b}"/><path d="M200 160 L230 220 L210 214 L196 236 L180 200Z" fill="${l}" opacity=".5"/><path d="M0 330 Q150 300 300 340 V400 H0Z" fill="${g}"/>`
      for (let k = 0; k < 6; k++) x += `<rect x="${40 + k * 22}" y="${360 - k * 10}" width="18" height="4" fill="${l}" opacity=".4"/>`
      x += fig(160, 312, 1, g)
      break
    case 'muro':
      x = sol(210, 150, 26) + longe + `<path d="M0 296 H300 V400 H0Z" fill="${g}"/>`
      for (let r = 0; r < 8; r++) for (let c = -1; c < 11; c++) {
        const X = c * 30 + (r % 2) * 15, Y = 282 - r * 14
        if ((r >= 4 && X > 200 - (r - 4) * 24) || (r >= 6 && X < 40)) continue
        x += `<rect x="${X}" y="${Y}" width="28" height="12" rx="1" fill="${b}" stroke="${g}" stroke-width="2"/>`
      }
      x += `<path d="M122 296 V232 Q147 208 172 232 V296Z" fill="${l}" opacity=".8"/>` + fig(147, 294, 0.9, g) + `<g fill="${g}" opacity=".9"><rect x="236" y="286" width="22" height="10"/><rect x="262" y="290" width="16" height="6"/></g>`
      break
  }
  return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ceu}${x}</svg>`
}

export function Poster({ cena, className }: { cena: Cena; className?: string }) {
  const id = useId()
  return <span className={'cena ' + (className ?? '')} dangerouslySetInnerHTML={{ __html: desenharCena(cena, id) }} />
}

export function Avatar({ paleta, i }: { paleta: Cena['paleta']; i: number }) {
  const c = i % 2 ? paleta[3] : paleta[0]
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill={paleta[1]} />
      <circle cx="32" cy="26" r="11" fill={c} />
      <path d="M12 62 Q14 41 32 41 Q50 41 52 62Z" fill={c} />
    </svg>
  )
}
