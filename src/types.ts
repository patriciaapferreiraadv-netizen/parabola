// Modelo de dados do catálogo. Espelha supabase/migrations (tabelas de usuário) e docs/modelo-de-dados.md.
export type Classificacao = '12+' | '14+' | '16+'
export type TipoCena = 'casa' | 'estrada' | 'mar' | 'poco' | 'cidade' | 'campo' | 'arvore' | 'montanha' | 'muro'

/** Cena ilustrada usada como pôster: tipo + paleta [luz do horizonte, céu, chão, brilho]. */
export interface Cena { tipo: TipoCena; paleta: [string, string, string, string] }

/** Onde o vídeo está hospedado. Sem vídeo, o player roda em modo demonstração. */
export interface Video { youtube?: string; mp4?: string }

export interface Filme {
  id: string
  titulo: string
  cena: Cena
  minutos: number
  tema: string
  passagem: string
  classificacao: Classificacao
  /** Usado só pelo simulador de receita (modelo assinatura). */
  premium: boolean
  sinopse: string
  /** Frases de exemplo mostradas como legenda no modo demonstração. */
  falas: string[]
  perguntas: string[]
  video?: Video
}

export interface Episodio {
  titulo: string
  minutos?: number
  passagem?: string
  sinopse?: string
  pergunta?: string
  /** Data de estreia (AAAA-MM-DD). Sem data = já disponível. */
  estreia?: string
  /** 'roteiro' = ainda em escrita, não aparece como disponível. */
  status?: 'roteiro'
  video?: Video
}

export interface Temporada { nome: string; episodios: Episodio[] }
export interface Personagem { nome: string; bio: string }

export interface Serie {
  id: string
  titulo: string
  cena: Cena
  classificacao: Classificacao
  tema: string
  fioBiblico: string
  agenda: string
  sinopse: string
  falas: string[]
  oracao: string
  personagens: Personagem[]
  temporadas: Temporada[]
}

export type ModeloReceita = 'assinatura' | 'anuncios' | 'doacoes'

export interface Preferencias {
  legendas: boolean
  autoplay: boolean
  modoGrupo: boolean
  avisos: boolean
  classificacaoMax: Classificacao
  modeloReceita: ModeloReceita
}

/** Estado do usuário. Chaves de conteúdo: "f:<filme>" ou "e:<serie>:<temporada>:<episodio>" (1-based). */
export interface EstadoUsuario {
  progresso: Record<string, number>
  recentes: string[]
  lista: string[]
  anotacoes: Record<string, string>
  avisos: string[]
  prefs: Preferencias
}
