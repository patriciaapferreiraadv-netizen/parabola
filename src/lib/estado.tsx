import type { Session } from '@supabase/supabase-js'
import { createPortal } from 'react-dom'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { EstadoUsuario, Preferencias } from '../types'
import { baixar, enviarTudo, mesclar, nuvem } from './nuvem'
import { supabase } from './supabase'

const CHAVE_LOCAL = 'parabola:v1'

const inicial: EstadoUsuario = {
  progresso: {}, recentes: [], lista: [], anotacoes: {}, avisos: [],
  prefs: { legendas: true, autoplay: true, modoGrupo: false, avisos: true, classificacaoMax: '16+', modeloReceita: 'assinatura' },
}

function lerLocal(): EstadoUsuario {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE_LOCAL) ?? 'null')
    if (v) return { ...inicial, ...v, prefs: { ...inicial.prefs, ...v.prefs } }
  } catch { /* sem armazenamento: segue com o estado inicial */ }
  return inicial
}

interface Ctx {
  estado: EstadoUsuario
  sessao: Session | null
  diarioNaNuvem: boolean
  sincronizando: boolean
  erroNuvem: string | null
  salvarProgresso: (chave: string, segundos: number) => void
  tocar: (chave: string) => void
  alternarLista: (chave: string) => boolean
  alternarAviso: (serieId: string) => boolean
  escreverAnotacao: (chave: string, texto: string) => void
  mudarPrefs: (p: Partial<Preferencias>) => void
  definirDiarioNaNuvem: (sim: boolean) => Promise<void>
  sair: () => Promise<void>
}

const Contexto = createContext<Ctx | null>(null)

export function ProvedorEstado({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoUsuario>(lerLocal)
  const [sessao, setSessao] = useState<Session | null>(null)
  const [diarioNaNuvem, setDiario] = useState(false)
  const [sincronizando, setSinc] = useState(false)
  const [erroNuvem, setErro] = useState<string | null>(null)
  const ref = useRef(estado)
  useEffect(() => { ref.current = estado }, [estado])
  const uid = sessao?.user.id
  const timers = useRef<Record<string, number>>({})

  useEffect(() => {
    try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(estado)) } catch { /* ignore */ }
  }, [estado])

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSessao(data.session))
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSessao(s))
    return () => data.subscription.unsubscribe()
  }, [])

  // Ao entrar: baixa da nuvem, mescla com o aparelho e envia o resultado de volta.
  useEffect(() => {
    if (!uid) return
    let ativo = true
    setSinc(true)
    baixar(uid)
      .then(async n => {
        if (!n || !ativo) return
        const comDiario = !!n.consentimentoDiario
        setDiario(comDiario)
        const m = mesclar(ref.current, n, comDiario)
        setEstado(m)
        await enviarTudo(uid, m, comDiario)
        setErro(null)
      })
      .catch(e => setErro(String(e.message ?? e)))
      .finally(() => ativo && setSinc(false))
    return () => { ativo = false }
  }, [uid])

  const depois = useCallback((id: string, fn: () => void, ms = 1500) => {
    clearTimeout(timers.current[id])
    timers.current[id] = window.setTimeout(fn, ms)
  }, [])

  const valor = useMemo<Ctx>(() => ({
    estado, sessao, diarioNaNuvem, sincronizando, erroNuvem,
    salvarProgresso: (chave, segundos) => {
      setEstado(e => ({ ...e, progresso: { ...e.progresso, [chave]: segundos } }))
      if (uid) depois('p:' + chave, () => nuvem.progresso(uid, chave, segundos), 4000)
    },
    tocar: chave => setEstado(e => ({ ...e, recentes: [chave, ...e.recentes.filter(k => k !== chave)].slice(0, 50) })),
    alternarLista: chave => {
      const tem = ref.current.lista.includes(chave)
      setEstado(e => ({ ...e, lista: tem ? e.lista.filter(k => k !== chave) : [chave, ...e.lista] }))
      if (uid) nuvem.lista(uid, chave, !tem)
      return !tem
    },
    alternarAviso: id => {
      const tem = ref.current.avisos.includes(id)
      setEstado(e => ({ ...e, avisos: tem ? e.avisos.filter(k => k !== id) : [...e.avisos, id] }))
      if (uid) nuvem.aviso(uid, id, !tem)
      return !tem
    },
    escreverAnotacao: (chave, texto) => {
      setEstado(e => ({ ...e, anotacoes: { ...e.anotacoes, [chave]: texto } }))
      if (uid && diarioNaNuvem) depois('a:' + chave, () => nuvem.anotacao(uid, chave, texto))
    },
    mudarPrefs: p => {
      const prefs = { ...ref.current.prefs, ...p }
      setEstado(e => ({ ...e, prefs }))
      if (uid) nuvem.prefs(uid, prefs)
    },
    definirDiarioNaNuvem: async sim => {
      if (!uid) return
      await nuvem.consentimento(uid, sim)
      if (sim) await enviarTudo(uid, ref.current, true)
      else await nuvem.apagarDiario(uid)
      setDiario(sim)
    },
    sair: async () => { await supabase?.auth.signOut(); setDiario(false) },
  }), [estado, sessao, diarioNaNuvem, sincronizando, erroNuvem, uid, depois])

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useEstado() {
  const c = useContext(Contexto)
  if (!c) throw new Error('useEstado fora do ProvedorEstado')
  return c
}

/** Mensagens curtas na parte de baixo da tela. */
const ContextoAviso = createContext<(m: string) => void>(() => {})
export function ProvedorAviso({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState('')
  const [on, setOn] = useState(false)
  const t = useRef(0)
  const mostrar = useCallback((m: string) => {
    setMsg(m); setOn(true); clearTimeout(t.current)
    t.current = window.setTimeout(() => setOn(false), 2200)
  }, [])
  return <ContextoAviso.Provider value={mostrar}>{children}{msg && createPortal(<div className={'toast' + (on ? ' on' : '')} role="status">{msg}</div>, document.querySelector('.app') ?? document.body)}</ContextoAviso.Provider>
}
export const useAviso = () => useContext(ContextoAviso)
