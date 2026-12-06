import { filmes, series } from '../data/catalogo'
import type { Classificacao, Episodio, Filme, ModeloReceita, Serie } from '../types'

export const hoje = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
export function dataCurta(iso: string) {
  const [a, m, d] = iso.split('-').map(Number)
  const dt = new Date(a, m - 1, d)
  return `${DIAS[dt.getDay()]}, ${d} ${MESES[m - 1]}`
}

export const filme = (id: string) => filmes.find(f => f.id === id)
export const serie = (id: string) => series.find(s => s.id === id)

export const permitido = (c: Classificacao, max: Classificacao) =>
  max === '16+' || (max === '14+' ? c !== '16+' : c === '12+')

export const disponivel = (e: Episodio, dia = hoje()) => e.status !== 'roteiro' && (!e.estreia || e.estreia <= dia)

// ---- Chaves de conteúdo ----
export const chaveFilme = (id: string) => `f:${id}`
export const chaveEp = (sid: string, t: number, e: number) => `e:${sid}:${t}:${e}`

export interface Item {
  chave: string
  titulo: string
  subtitulo: string
  rotulo: string
  segundos: number
  falas: string[]
  passagem: string
  perguntas: string[]
  oracao: string
  nomeReflexao: string
  cenaDe: Filme | Serie
  filme?: Filme
  serie?: Serie
  t?: number
  e?: number
  ep?: Episodio
}

export function item(chave: string): Item | undefined {
  const p = chave.split(':')
  if (p[0] === 'f') {
    const f = filme(p[1])
    if (!f) return
    return { chave, titulo: f.titulo, subtitulo: `${f.minutos} min · ${f.tema}`, rotulo: 'Filme', segundos: f.minutos * 60, falas: f.falas,
      passagem: f.passagem, perguntas: f.perguntas, oracao: '', nomeReflexao: f.titulo, cenaDe: f, filme: f }
  }
  const s = serie(p[1]), t = +p[2], e = +p[3]
  const ep = s?.temporadas[t - 1]?.episodios[e - 1]
  if (!s || !ep) return
  return { chave, titulo: s.titulo, subtitulo: `T${t}:E${e} · ${ep.titulo}`, rotulo: `T${t}:E${e}`, segundos: (ep.minutos ?? 12) * 60,
    falas: s.falas, passagem: ep.passagem ?? s.fioBiblico, perguntas: ep.pergunta ? [ep.pergunta] : [], oracao: s.oracao,
    nomeReflexao: ep.titulo, cenaDe: s, serie: s, t, e, ep }
}

export const concluido = (chave: string, prog: Record<string, number>) => {
  const it = item(chave)
  return !!it && (prog[chave] ?? 0) >= it.segundos * 0.95
}
export const porcentagem = (chave: string, prog: Record<string, number>) => {
  const it = item(chave)
  return it ? Math.min(100, Math.round(((prog[chave] ?? 0) / it.segundos) * 100)) : 0
}

/** Próximo episódio disponível depois desta chave (ou null). */
export function proximo(chave: string, dia = hoje()): string | null {
  const it = item(chave)
  if (!it?.serie || !it.t || !it.e) return null
  const s = it.serie
  let t = it.t, e = it.e + 1
  if (!s.temporadas[t - 1].episodios[e - 1]) { t++; e = 1 }
  const ep = s.temporadas[t - 1]?.episodios[e - 1]
  return ep && disponivel(ep, dia) ? chaveEp(s.id, t, e) : null
}

/** Episódio para "Continuar" / "Assistir" de uma série. */
export function proximoDaSerie(s: Serie, recentes: string[], prog: Record<string, number>) {
  const k = recentes.find(x => x.startsWith(`e:${s.id}:`))
  if (!k || !item(k)) return chaveEp(s.id, 1, 1)
  if (!concluido(k, prog)) return k
  return proximo(k) ?? k
}

/** Texto de lançamento: próxima estreia ou a agenda fixa. */
export function infoLancamento(s: Serie, dia = hoje()) {
  for (const t of s.temporadas) for (const e of t.episodios) if (e.estreia && e.estreia > dia) return `Próximo episódio: ${dataCurta(e.estreia)}`
  return s.agenda
}
export const emLancamento = (s: Serie, dia = hoje()) => s.temporadas.some(t => t.episodios.some(e => e.estreia && e.estreia > dia))
export const temporadasDisponiveis = (s: Serie) => s.temporadas.filter(t => t.episodios.some(e => disponivel(e))).length

/** Simulador de receita: o que fica bloqueado no modelo assinatura. */
export function bloqueado(chave: string, modelo: ModeloReceita) {
  if (modelo !== 'assinatura') return false
  const it = item(chave)
  if (!it) return false
  if (it.filme) return it.filme.premium
  return (it.t ?? 1) > 1 || (it.e ?? 1) > 3
}

export const temas = () => [...new Set([...filmes.map(f => f.tema), ...series.map(s => s.tema)])]
