import { useState } from 'react'
import { CartaoFilme, CartaoSerie } from '../components/Cartoes'
import { filmes, series } from '../data/catalogo'
import { permitido, temas } from '../lib/conteudo'
import { useEstado } from '../lib/estado'

const normalizar = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export default function Buscar() {
  const { estado } = useEstado()
  const [q, setQ] = useState('')
  const [tema, setTema] = useState('')
  const max = estado.prefs.classificacaoMax
  const n = normalizar(q.trim())
  const fr = filmes.filter(f => permitido(f.classificacao, max) && (!tema || f.tema === tema) && (!n || normalizar(f.titulo + f.sinopse + f.tema + f.passagem).includes(n)))
  const sr = series.filter(s => permitido(s.classificacao, max) && (!tema || s.tema === tema) && (!n || normalizar(
    s.titulo + s.sinopse + s.tema + s.fioBiblico + s.personagens.map(p => p.nome).join(' ') + s.temporadas.flatMap(t => t.episodios.map(e => e.titulo + (e.passagem ?? ''))).join(' '),
  ).includes(n)))
  return (
    <>
      <div className="search"><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Busque título, tema, passagem ou personagem" aria-label="Buscar" /></div>
      <div className="chips">{temas().map(c => <button key={c} className="chip" aria-pressed={tema === c} onClick={() => setTema(tema === c ? '' : c)}>{c}</button>)}</div>
      {sr.length > 0 && <section className="sec first"><h2>Séries</h2><div className="grid">{sr.map(s => <CartaoSerie key={s.id} s={s} />)}</div></section>}
      {fr.length > 0 && <section className="sec"><h2>Filmes</h2><div className="grid">{fr.map(f => <CartaoFilme key={f.id} f={f} />)}</div></section>}
      {!sr.length && !fr.length && <div className="empty"><h2>Nada encontrado</h2>Tente outro tema, como perdão ou esperança.</div>}
    </>
  )
}
