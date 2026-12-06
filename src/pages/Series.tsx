import { Link } from 'react-router-dom'
import { Poster } from '../components/Poster'
import { series } from '../data/catalogo'
import { infoLancamento, permitido } from '../lib/conteudo'
import { useEstado } from '../lib/estado'

export default function Series() {
  const { estado } = useEstado()
  const ss = series.filter(s => permitido(s.classificacao, estado.prefs.classificacaoMax))
  return (
    <>
      <div className="head"><h2>Séries</h2><p>Histórias em temporadas, com episódios de 8 a 15 minutos e uma reflexão no fim de cada um.</p></div>
      <div className="lista-series">
        {ss.length ? ss.map(s => (
          <Link key={s.id} className="wide" to={`/serie/${s.id}`}>
            <span className="p"><Poster cena={s.cena} /></span>
            <span><span className="tag">{s.classificacao} · {s.tema}</span><h3>{s.titulo}</h3><span className="sm clamp">{s.sinopse}</span><span className="nx">{infoLancamento(s)}</span></span>
          </Link>
        )) : <div className="empty"><h2>Nenhuma série</h2>Ajuste a classificação máxima no perfil.</div>}
      </div>
    </>
  )
}
