import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { bloqueado, chaveFilme, emLancamento, item, porcentagem, temporadasDisponiveis } from '../lib/conteudo'
import { useEstado } from '../lib/estado'
import type { Filme, Serie } from '../types'
import { usePlayer } from './Player'
import { Poster } from './Poster'

export function CartaoFilme({ f }: { f: Filme }) {
  const { estado } = useEstado()
  return (
    <Link className="card" to={`/filme/${f.id}`}>
      <span className="p"><Poster cena={f.cena} />{bloqueado(chaveFilme(f.id), estado.prefs.modeloReceita) && <span className="lock">Assinantes</span>}</span>
      <b>{f.titulo}</b><span>{f.minutos} min · {f.tema}</span>
    </Link>
  )
}

export function CartaoSerie({ s }: { s: Serie }) {
  const n = temporadasDisponiveis(s)
  return (
    <Link className="card" to={`/serie/${s.id}`}>
      <span className="p"><Poster cena={s.cena} />{emLancamento(s) && <span className="badge">Novos eps.</span>}</span>
      <b>{s.titulo}</b><span>{n ? `${n} ${n > 1 ? 'temporadas' : 'temporada'}` : 'Em breve'} · {s.tema}</span>
    </Link>
  )
}

export function CartaoContinuar({ chave }: { chave: string }) {
  const { estado } = useEstado()
  const { abrir } = usePlayer()
  const it = item(chave)
  if (!it) return null
  return (
    <button className="card cw" onClick={() => abrir(chave)}>
      <span className="p"><Poster cena={it.cenaDe.cena} /><span className="pg"><i style={{ width: porcentagem(chave, estado.progresso) + '%' }} /></span></span>
      <b>{it.titulo}</b><span>{it.serie ? it.subtitulo : `Filme · ${it.subtitulo}`}</span>
    </button>
  )
}

export function Fileira({ titulo, children }: { titulo: string; children: ReactNode[] }) {
  if (!children.length) return null
  return <section className="sec"><h2>{titulo}</h2><div className="rail">{children}</div></section>
}
