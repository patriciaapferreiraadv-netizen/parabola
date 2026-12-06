import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePlayer } from '../components/Player'
import { Avatar, Poster } from '../components/Poster'
import { bloqueado, chaveEp, concluido, dataCurta, disponivel, emLancamento, item, porcentagem, proximoDaSerie, serie } from '../lib/conteudo'
import { useAviso, useEstado } from '../lib/estado'

export default function SerieDetalhe() {
  const { id = '' } = useParams()
  const s = serie(id)
  const nav = useNavigate()
  const { estado, alternarLista, alternarAviso } = useEstado()
  const { abrir } = usePlayer()
  const aviso = useAviso()
  const u = s ? proximoDaSerie(s, estado.recentes, estado.progresso) : ''
  const [ti, setTi] = useState(() => (u ? +u.split(':')[2] - 1 : 0))
  if (!s) return <div className="empty"><h2>Série não encontrada</h2></div>
  const T = s.temporadas[ti] ?? s.temporadas[0]
  const comecou = estado.recentes.some(k => k.startsWith(`e:${s.id}:`))
  const salvo = estado.lista.includes(`s:${s.id}`)
  const seguindo = estado.avisos.includes(s.id)
  const temEp = s.temporadas[0].episodios.some(e => disponivel(e))
  return (
    <div className="detail">
      <div className="hero full"><button className="back" onClick={() => nav(-1)} aria-label="Voltar">‹</button><Poster cena={s.cena} /></div>
      <div className="body">
        <h1>{s.titulo}</h1>
        <div className="meta">Série · {s.temporadas.length} {s.temporadas.length > 1 ? 'temporadas' : 'temporada'} · {s.classificacao} · {s.tema}</div>
        <div className="tags"><span className="tag ai">Gerado com IA</span><span className="tag">Estilo dorama</span><span className="tag">{s.agenda}</span></div>
        <div className="row mb">
          {temEp && <button className="btn" onClick={() => abrir(u)}>▶ {comecou ? 'Continuar' : 'Assistir'} {item(u)?.rotulo}</button>}
          <button className="btn ghost" onClick={() => aviso(alternarLista(`s:${s.id}`) ? 'Salvo na sua lista' : 'Removido da lista')}>{salvo ? '✓ Na lista' : '+ Salvar'}</button>
          {emLancamento(s) && <button className="btn ghost" onClick={() => aviso(alternarAviso(s.id) ? 'Você será avisado quando sair o próximo episódio' : 'Avisos desligados')}>{seguindo ? '✓ Avisando' : 'Avisar novos eps.'}</button>}
        </div>
        <p>{s.sinopse}</p>
        <div className="verse">Fio bíblico da série: {s.fioBiblico}</div>
        {estado.prefs.modoGrupo && <div className="box"><h3>Modo grupo ativo</h3><div className="sm">Cada episódio termina com um guia de 30 minutos para o líder conduzir o encontro da semana.</div></div>}
      </div>
      <section className="sec flush"><h2>Personagens</h2>
        <div className="pcs">{s.personagens.map((p, i) => <div className="pc" key={p.nome}><Avatar paleta={s.cena.paleta} i={i} /><b>{p.nome}</b><span>{p.bio}</span></div>)}</div>
      </section>
      <section className="sec"><h2>Episódios</h2>
        <div className="seasons">{s.temporadas.map((t, i) => <button key={t.nome} className="chip" aria-pressed={ti === i} onClick={() => setTi(i)}>{t.nome}</button>)}</div>
        <div className="eps">
          {T.episodios.length ? T.episodios.map((e, ei) => {
            const k = chaveEp(s.id, ti + 1, ei + 1)
            if (!disponivel(e)) return (
              <div className="ep off" key={k}><span className="n">{ei + 1}</span><span><b>{e.titulo}</b>{e.minutos && <span className="m">{e.minutos} min</span>}</span>
                <span className="st">{e.estreia ? `Estreia ${dataCurta(e.estreia)}` : 'Em roteiro'}</span></div>
            )
            const lk = bloqueado(k, estado.prefs.modeloReceita), feito = concluido(k, estado.progresso), pc = porcentagem(k, estado.progresso)
            return (
              <button className="ep" key={k} onClick={() => abrir(k)}>
                <span className="n">{ei + 1}</span>
                <span><b>{e.titulo}</b><span className="m">{e.minutos} min · {e.passagem}</span><span className="d">{e.sinopse}</span>
                  {pc > 0 && !feito && <span className="pg"><i style={{ width: pc + '%' }} /></span>}</span>
                <span className={'st' + (feito ? ' ok' : '')}>{lk ? 'Assinantes' : feito ? '✓ Visto' : pc ? 'Continuar' : '▶'}</span>
              </button>
            )
          }) : <div className="empty compact"><h2>Em produção</h2>Esta temporada ainda está sendo escrita.</div>}
        </div>
      </section>
    </div>
  )
}
