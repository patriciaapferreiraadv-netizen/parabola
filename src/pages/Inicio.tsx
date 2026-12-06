import { Link } from 'react-router-dom'
import { CartaoContinuar, CartaoFilme, CartaoSerie, Fileira } from '../components/Cartoes'
import { usePlayer } from '../components/Player'
import { Poster } from '../components/Poster'
import { fileiras, filmes, series } from '../data/catalogo'
import { concluido, filme, infoLancamento, item, permitido, proximoDaSerie } from '../lib/conteudo'
import { useEstado } from '../lib/estado'

export default function Inicio() {
  const { estado } = useEstado()
  const { abrir } = usePlayer()
  const max = estado.prefs.classificacaoMax
  const ss = series.filter(s => permitido(s.classificacao, max))
  const fs = filmes.filter(f => permitido(f.classificacao, max))
  const destaque = ss.find(s => s.id === 'segunda') ?? ss[0]

  const continuar: string[] = []
  const vistas = new Set<string>()
  for (const k of estado.recentes) {
    const it = item(k)
    if (!it) continue
    if (it.filme) {
      if (permitido(it.filme.classificacao, max) && !concluido(k, estado.progresso) && (estado.progresso[k] ?? 0) > 0) continuar.push(k)
    } else if (it.serie && !vistas.has(it.serie.id) && permitido(it.serie.classificacao, max)) {
      vistas.add(it.serie.id)
      const u = proximoDaSerie(it.serie, estado.recentes, estado.progresso)
      if (!concluido(u, estado.progresso)) continuar.push(u)
    }
  }

  const curtos = fs.filter(f => f.minutos < 15)
  return (
    <>
      <p className="note">Títulos, sinopses e cenas são exemplos fictícios desta versão.</p>
      {destaque && (() => {
        const u = proximoDaSerie(destaque, estado.recentes, estado.progresso)
        const comecou = estado.recentes.some(k => k.startsWith(`e:${destaque.id}:`))
        return (
          <div className="hero">
            <Poster cena={destaque.cena} />
            <div className="cap">
              <span className="tag ai">Gerado com IA</span> <span className="tag">Série</span>
              <h1>{destaque.titulo}</h1>
              <div className="meta">{destaque.classificacao} · {destaque.tema} · {infoLancamento(destaque)}</div>
              <div className="row">
                <button className="btn" onClick={() => abrir(u)}>▶ {comecou ? 'Continuar' : 'Assistir'} {item(u)?.rotulo}</button>
                <Link className="btn ghost" to={`/serie/${destaque.id}`}>Episódios</Link>
              </div>
            </div>
          </div>
        )
      })()}
      <Fileira titulo="Continuar assistindo">{continuar.map(k => <CartaoContinuar key={k} chave={k} />)}</Fileira>
      <Fileira titulo="Séries estilo dorama">{ss.map(s => <CartaoSerie key={s.id} s={s} />)}</Fileira>
      {fileiras.map(([nome, ids]) => (
        <Fileira key={nome} titulo={nome}>{ids.map(filme).filter(f => f && fs.includes(f)).map(f => <CartaoFilme key={f!.id} f={f!} />)}</Fileira>
      ))}
      <Fileira titulo="Menos de 15 minutos">{curtos.map(f => <CartaoFilme key={f.id} f={f} />)}</Fileira>
    </>
  )
}
