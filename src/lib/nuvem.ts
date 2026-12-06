// Sincronização do estado do usuário com o Supabase (tabelas em supabase/migrations).
import type { EstadoUsuario, Preferencias } from '../types'
import { supabase } from './supabase'

export interface DadosNuvem {
  progresso: Record<string, number>
  recentes: string[]
  lista: string[]
  anotacoes: Record<string, string>
  avisos: string[]
  prefs: Partial<Preferencias> | null
  consentimentoDiario: string | null
}

export async function baixar(uid: string): Promise<DadosNuvem | null> {
  if (!supabase) return null
  const [p, l, a, v, pf] = await Promise.all([
    supabase.from('progresso').select('chave,segundos,atualizado_em').eq('usuario_id', uid).order('atualizado_em', { ascending: false }),
    supabase.from('lista').select('chave').eq('usuario_id', uid).order('criado_em', { ascending: false }),
    supabase.from('anotacao').select('chave,texto').eq('usuario_id', uid),
    supabase.from('aviso_serie').select('serie_id').eq('usuario_id', uid),
    supabase.from('perfil').select('prefs,consentimento_diario_em').eq('id', uid).maybeSingle(),
  ])
  const erro = p.error || l.error || a.error || v.error || pf.error
  if (erro) throw erro
  return {
    progresso: Object.fromEntries((p.data ?? []).map(r => [r.chave, r.segundos])),
    recentes: (p.data ?? []).map(r => r.chave),
    lista: (l.data ?? []).map(r => r.chave),
    anotacoes: Object.fromEntries((a.data ?? []).map(r => [r.chave, r.texto])),
    avisos: (v.data ?? []).map(r => r.serie_id),
    prefs: pf.data?.prefs ?? null,
    consentimentoDiario: pf.data?.consentimento_diario_em ?? null,
  }
}

/** Junta o que estava no aparelho com o que veio da nuvem, sem perder nada. */
export function mesclar(local: EstadoUsuario, n: DadosNuvem, comDiario: boolean): EstadoUsuario {
  const progresso = { ...local.progresso }
  for (const [k, s] of Object.entries(n.progresso)) progresso[k] = Math.max(progresso[k] ?? 0, s)
  return {
    progresso,
    recentes: [...new Set([...local.recentes, ...n.recentes])].slice(0, 50),
    lista: [...new Set([...local.lista, ...n.lista])],
    anotacoes: comDiario ? { ...local.anotacoes, ...n.anotacoes } : local.anotacoes,
    avisos: [...new Set([...local.avisos, ...n.avisos])],
    prefs: { ...local.prefs, ...(n.prefs ?? {}) },
  }
}

export async function enviarTudo(uid: string, e: EstadoUsuario, comDiario: boolean) {
  if (!supabase) return
  const agora = Date.now()
  const prog = e.recentes.filter(k => k in e.progresso).map((chave, i) => ({ usuario_id: uid, chave, segundos: Math.round(e.progresso[chave]), atualizado_em: new Date(agora - i * 1000).toISOString() }))
  await Promise.all([
    prog.length && supabase.from('progresso').upsert(prog),
    e.lista.length && supabase.from('lista').upsert(e.lista.map(chave => ({ usuario_id: uid, chave }))),
    e.avisos.length && supabase.from('aviso_serie').upsert(e.avisos.map(serie_id => ({ usuario_id: uid, serie_id }))),
    supabase.from('perfil').update({ prefs: e.prefs }).eq('id', uid),
    comDiario && Object.keys(e.anotacoes).length && supabase.from('anotacao').upsert(Object.entries(e.anotacoes).map(([chave, texto]) => ({ usuario_id: uid, chave, texto }))),
  ])
}

export const nuvem = {
  progresso: (uid: string, chave: string, segundos: number) =>
    supabase?.from('progresso').upsert({ usuario_id: uid, chave, segundos: Math.round(segundos), atualizado_em: new Date().toISOString() }),
  lista: (uid: string, chave: string, incluir: boolean) =>
    incluir ? supabase?.from('lista').upsert({ usuario_id: uid, chave }) : supabase?.from('lista').delete().match({ usuario_id: uid, chave }),
  aviso: (uid: string, serie_id: string, incluir: boolean) =>
    incluir ? supabase?.from('aviso_serie').upsert({ usuario_id: uid, serie_id }) : supabase?.from('aviso_serie').delete().match({ usuario_id: uid, serie_id }),
  anotacao: (uid: string, chave: string, texto: string) =>
    texto.trim() ? supabase?.from('anotacao').upsert({ usuario_id: uid, chave, texto, atualizado_em: new Date().toISOString() }) : supabase?.from('anotacao').delete().match({ usuario_id: uid, chave }),
  prefs: (uid: string, prefs: Preferencias) => supabase?.from('perfil').update({ prefs }).eq('id', uid),
  consentimento: (uid: string, sim: boolean) => supabase?.from('perfil').update({ consentimento_diario_em: sim ? new Date().toISOString() : null }).eq('id', uid),
  apagarDiario: (uid: string) => supabase?.from('anotacao').delete().eq('usuario_id', uid),
}
