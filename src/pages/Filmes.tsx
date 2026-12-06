import { useState } from 'react'
import { CartaoFilme } from '../components/Cartoes'
import { filmes } from '../data/catalogo'
import { permitido } from '../lib/conteudo'
import { useEstado } from '../lib/estado'

export default function Filmes() {
  const { estado } = useEstado()
  const [tema, setTema] = useState('')
  const temas = [...new Set(filmes.map(f => f.tema))]
  const r = filmes.filter(f => permitido(f.classificacao, estado.prefs.classificacaoMax) && (!tema || f.tema === tema))
  return (
    <>
      <div className="head"><h2>Filmes</h2><p>Parábolas de hoje, de 9 a 20 minutos, com começo, meio e fim.</p></div>
      <div className="chips">{temas.map(c => <button key={c} className="chip" aria-pressed={tema === c} onClick={() => setTema(tema === c ? '' : c)}>{c}</button>)}</div>
      {r.length ? <div className="grid">{r.map(f => <CartaoFilme key={f.id} f={f} />)}</div>
        : <div className="empty"><h2>Nenhum filme aqui</h2>Mude o tema ou a classificação máxima no perfil.</div>}
    </>
  )
}
