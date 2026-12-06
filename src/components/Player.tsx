import { createPortal } from 'react-dom'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { bloqueado, disponivel, infoLancamento, item, proximo, type Item } from '../lib/conteudo'
import { useAviso, useEstado } from '../lib/estado'
import { Poster } from './Poster'

const ABERTURA = 90
const VELOCIDADE_DEMO = 20 // segundos de "vídeo" por segundo real no modo demonstração

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const ContextoPlayer = createContext<{ abrir: (chave: string) => void }>({ abrir: () => {} })
export const usePlayer = () => useContext(ContextoPlayer)

export function ProvedorPlayer({ children }: { children: ReactNode }) {
  const [chave, setChave] = useState<string | null>(null)
  const { estado, tocar } = useEstado()
  const aviso = useAviso()
  const abrir = useCallback((k: string) => {
    const it = item(k)
    if (!it) return
    if (it.ep && !disponivel(it.ep)) return aviso('Este episódio ainda não estreou')
    if (bloqueado(k, estado.prefs.modeloReceita)) return aviso('Exemplo: aqui abriria a tela de assinatura')
    tocar(k)
    setChave(k)
  }, [estado.prefs.modeloReceita, tocar, aviso])
  return (
    <ContextoPlayer.Provider value={{ abrir }}>
      {children}
      {chave && createPortal(<Player key={chave} chave={chave} onFechar={() => setChave(null)} onAbrir={abrir} />, document.querySelector('.app') ?? document.body)}
    </ContextoPlayer.Provider>
  )
}

// ---- YouTube IFrame API (carregada só quando há vídeo do YouTube) ----
type YTPlayer = { getCurrentTime(): number; getDuration(): number; playVideo(): void; pauseVideo(): void; seekTo(s: number, a: boolean): void; destroy(): void }
declare global { interface Window { YT?: { Player: new (el: HTMLElement, o: object) => YTPlayer }; onYouTubeIframeAPIReady?: () => void } }
let apiYT: Promise<void> | null = null
function carregarYT() {
  if (window.YT?.Player) return Promise.resolve()
  apiYT ??= new Promise(ok => {
    window.onYouTubeIframeAPIReady = () => ok()
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(s)
  })
  return apiYT
}

function Player({ chave, onFechar, onAbrir }: { chave: string; onFechar: () => void; onAbrir: (k: string) => void }) {
  const it = item(chave)!
  const { estado, salvarProgresso } = useEstado()
  const { prefs } = estado
  const video = it.filme?.video ?? it.ep?.video
  const modo = video?.youtube ? 'youtube' : video?.mp4 ? 'mp4' : 'demo'
  const inicio = (estado.progresso[chave] ?? 0) < it.segundos * 0.95 ? estado.progresso[chave] ?? 0 : 0
  const [t, setT] = useState(inicio)
  const [dur, setDur] = useState(it.segundos)
  const [tocando, setTocando] = useState(true)
  const [fim, setFim] = useState(false)
  const [anuncio, setAnuncio] = useState(prefs.modeloReceita === 'anuncios' ? 5 : 0)
  const yt = useRef<YTPlayer | null>(null)
  const mp4 = useRef<HTMLVideoElement>(null)
  const caixaYT = useRef<HTMLDivElement>(null)

  const terminar = useCallback(() => { setTocando(false); setFim(true) }, [])

  // Anúncio simulado
  useEffect(() => {
    if (anuncio <= 0) return
    const id = setTimeout(() => setAnuncio(a => a - 1), 1000)
    return () => clearTimeout(id)
  }, [anuncio])

  // Modo demonstração: o tempo avança sozinho
  useEffect(() => {
    if (modo !== 'demo' || !tocando || anuncio > 0 || fim) return
    const id = setInterval(() => setT(x => {
      const n = Math.min(dur, x + VELOCIDADE_DEMO)
      if (n >= dur) terminar()
      return n
    }), 1000)
    return () => clearInterval(id)
  }, [modo, tocando, anuncio, fim, dur, terminar])

  // YouTube
  useEffect(() => {
    if (modo !== 'youtube' || anuncio > 0 || !caixaYT.current) return
    let vivo = true, poll = 0
    carregarYT().then(() => {
      if (!vivo || !caixaYT.current || !window.YT) return
      yt.current = new window.YT.Player(caixaYT.current, {
        videoId: video!.youtube, host: 'https://www.youtube-nocookie.com',
        playerVars: { start: Math.floor(inicio), autoplay: 1, rel: 0, playsinline: 1, cc_load_policy: prefs.legendas ? 1 : 0, cc_lang_pref: 'pt' },
        events: {
          onReady: () => { const d = yt.current!.getDuration(); if (d) setDur(d) },
          onStateChange: (e: { data: number }) => { if (e.data === 0) terminar(); if (e.data === 1) setTocando(true); if (e.data === 2) setTocando(false) },
        },
      })
      poll = window.setInterval(() => { const c = yt.current?.getCurrentTime?.(); if (c != null) setT(c) }, 1000)
    })
    return () => { vivo = false; clearInterval(poll); yt.current?.destroy(); yt.current = null }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modo, anuncio > 0])

  // Salva o progresso
  useEffect(() => { if (t > 0) salvarProgresso(chave, Math.min(t, dur)) }, [Math.floor(t / 10), fim]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (fim) salvarProgresso(chave, dur) }, [fim]) // eslint-disable-line react-hooks/exhaustive-deps

  const pular = (s: number) => {
    const n = Math.max(0, Math.min(dur, s))
    setT(n); setFim(false)
    if (yt.current) yt.current.seekTo(n, true)
    if (mp4.current) mp4.current.currentTime = n
    if (n >= dur * 0.99) { setT(dur); terminar() }
  }
  const alternar = () => {
    if (fim) { pular(0); setTocando(true); yt.current?.playVideo(); mp4.current?.play(); return }
    const novo = !tocando
    setTocando(novo)
    if (novo) { yt.current?.playVideo(); mp4.current?.play() } else { yt.current?.pauseVideo(); mp4.current?.pause() }
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onFechar() }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [onFechar])

  const abertura = !!it.serie && t < ABERTURA && anuncio <= 0 && !fim
  const fala = it.falas[Math.min(it.falas.length - 1, Math.floor((t / dur) * it.falas.length))]

  return (
    <div className="player" role="dialog" aria-label={`Assistindo ${it.titulo}`}>
      <div className={'screen' + (tocando ? '' : ' paused')}>
        {modo === 'demo' && <Poster cena={it.cenaDe.cena} className="drift" />}
        {modo === 'youtube' && anuncio <= 0 && <div className="yt"><div ref={caixaYT} /></div>}
        {modo === 'mp4' && anuncio <= 0 && (
          <video ref={mp4} className="mp4" src={video!.mp4} autoPlay playsInline
            onLoadedMetadata={e => { const v = e.currentTarget; if (v.duration) setDur(v.duration); v.currentTime = inicio }}
            onTimeUpdate={e => setT(e.currentTarget.currentTime)} onEnded={terminar} />
        )}
        <button className="close" onClick={onFechar} aria-label="Fechar">✕</button>
        {anuncio > 0 && <div className="ad">Anúncio · o vídeo começa em {anuncio}s</div>}
        {abertura && <><div className="intro">Abertura</div><button className="skip" onClick={() => pular(ABERTURA)}>Pular abertura</button></>}
        {modo === 'demo' && <div className="sub">{prefs.legendas && anuncio <= 0 && !abertura ? fala : ''}</div>}
        {modo === 'demo' && !fim && <div className="demo">Modo demonstração: vídeo ainda não publicado</div>}
        {fim && <FimDoVideo it={it} onAbrir={onAbrir} />}
      </div>
      <div className="ctrl">
        <div className="bar" role="slider" aria-label="Progresso" aria-valuemin={0} aria-valuemax={Math.round(dur)} aria-valuenow={Math.round(t)} tabIndex={0}
          onClick={e => { const r = e.currentTarget.getBoundingClientRect(); pular(((e.clientX - r.left) / r.width) * dur) }}
          onKeyDown={e => { if (e.key === 'ArrowRight') pular(t + 15); if (e.key === 'ArrowLeft') pular(t - 15) }}>
          <i style={{ width: (t / dur) * 100 + '%' }} />
        </div>
        <div className="times"><span>{fmt(t)}</span><span>{fmt(dur)}</span></div>
        <div className="pctl">
          <span className="t">{it.titulo}<small>{it.subtitulo}</small></span>
          <button className="round" onClick={alternar} aria-label={tocando ? 'Pausar' : 'Reproduzir'}>{tocando ? '❚❚' : '▶'}</button>
        </div>
      </div>
    </div>
  )
}

function FimDoVideo({ it, onAbrir }: { it: Item; onAbrir: (k: string) => void }) {
  const { estado, escreverAnotacao } = useEstado()
  const prox = proximo(it.chave)
  const proxIt = prox ? item(prox) : null
  const livre = prox && !bloqueado(prox, estado.prefs.modeloReceita)
  const [conta, setConta] = useState(estado.prefs.autoplay && livre ? 10 : 0)
  const [parado, setParado] = useState(false)
  useEffect(() => {
    if (!conta || parado) return
    const id = setTimeout(() => { if (conta === 1 && prox) onAbrir(prox); setConta(c => c - 1) }, 1000)
    return () => clearTimeout(id)
  }, [conta, parado, prox, onAbrir])
  const guia = [
    'Acolhida (5 min): cada pessoa diz, em uma palavra, como chegou.',
    `Leitura em voz alta: ${it.passagem}.`,
    `Conversa (15 min): ${it.perguntas.join(' ')}`,
    'Aplicação: o que cada um vai fazer diferente nesta semana?',
    'Oração em duplas (5 min).',
  ]
  return (
    <div className="end">
      <span className="tag ai">{it.serie ? 'Reflexão do episódio' : 'Reflexão do filme'}</span>
      <h2>{it.nomeReflexao}</h2>
      <div className="verse">{it.passagem}</div>
      <div className="box"><h3>Para pensar</h3>{it.perguntas.map(q => <p key={q}>{q}</p>)}</div>
      {it.oracao && <div className="box"><h3>Oração</h3><p>{it.oracao}</p></div>}
      <label htmlFor="diario">Meu diário <span className="sm">· só você vê</span></label>
      <textarea id="diario" placeholder="O que isto mexeu em você?" value={estado.anotacoes[it.chave] ?? ''}
        onFocus={() => setParado(true)} onChange={e => escreverAnotacao(it.chave, e.target.value)} />
      <details open={estado.prefs.modoGrupo}><summary>Guia para o grupo</summary><ol>{guia.map(g => <li key={g}>{g}</li>)}</ol></details>
      {prox && proxIt ? (
        <div className="nextbox">
          <b>A seguir: {proxIt.subtitulo}</b>
          {conta > 0 && <span className="sm cd">{parado ? 'Contagem pausada enquanto você escreve.' : `Começa em ${conta} s`}</span>}
          <div className="row">
            <button className="btn" onClick={() => onAbrir(prox)}>{livre ? '▶ Assistir agora' : 'Assinar para continuar'}</button>
            {conta > 0 && !parado && <button className="btn ghost" onClick={() => setConta(0)}>Cancelar</button>}
          </div>
        </div>
      ) : it.serie && <div className="nextbox"><b>Você está em dia com {it.titulo}.</b><span className="sm">{infoLancamento(it.serie)}</span></div>}
    </div>
  )
}
