import { useNavigate, useParams } from 'react-router-dom'
import { usePlayer } from '../components/Player'
import { Poster } from '../components/Poster'
import { bloqueado, chaveFilme, concluido, filme, porcentagem } from '../lib/conteudo'
import { useAviso, useEstado } from '../lib/estado'

export default function FilmeDetalhe() {
  const { id = '' } = useParams()
  const f = filme(id)
  const nav = useNavigate()
  const { estado, alternarLista } = useEstado()
  const { abrir } = usePlayer()
  const aviso = useAviso()
  if (!f) return <div className="empty"><h2>Filme não encontrado</h2></div>
  const k = chaveFilme(f.id), lk = bloqueado(k, estado.prefs.modeloReceita)
  const salvo = estado.lista.includes(k)
  const andamento = (estado.progresso[k] ?? 0) > 0 && !concluido(k, estado.progresso)
  return (
    <div className="detail">
      <div className="hero full"><button className="back" onClick={() => nav(-1)} aria-label="Voltar">‹</button><Poster cena={f.cena} /></div>
      <div className="body">
        <h1>{f.titulo}</h1>
        <div className="meta">Filme · {f.minutos} min · {f.classificacao} · {f.tema}</div>
        <div className="tags"><span className="tag ai">Gerado com IA</span><span className="tag">{f.tema}</span>{lk && <span className="tag gold">Assinantes</span>}</div>
        <div className="row mb">
          <button className="btn" onClick={() => abrir(k)}>{lk ? 'Assinar para assistir' : andamento ? '▶ Continuar' : '▶ Assistir'}</button>
          <button className="btn ghost" onClick={() => aviso(alternarLista(k) ? 'Salvo na sua lista' : 'Removido da lista')}>{salvo ? '✓ Na lista' : '+ Salvar'}</button>
          {estado.prefs.modeloReceita === 'doacoes' && <button className="btn ghost" onClick={() => aviso('Exemplo: aqui abriria a página de doação')}>Apoiar</button>}
        </div>
        {andamento && <span className="pg mb"><i style={{ width: porcentagem(k, estado.progresso) + '%' }} /></span>}
        <p>{f.sinopse}</p>
        <div className="verse">Inspirado em {f.passagem}</div>
        <div className="box"><h3>Para conversar em grupo</h3><ol>{f.perguntas.map(q => <li key={q}>{q}</li>)}</ol></div>
      </div>
    </div>
  )
}
