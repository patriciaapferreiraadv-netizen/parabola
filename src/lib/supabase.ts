import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
// Aceita a chave nova (sb_publishable_...) ou a antiga (anon). As duas são públicas e podem ficar no navegador.
const chave = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined

/** Null quando o app roda sem Supabase configurado: tudo fica salvo só neste aparelho. */
export const supabase: SupabaseClient | null = url && chave ? createClient(url, chave) : null
