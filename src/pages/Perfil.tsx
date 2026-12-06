import { Link } from 'react-router-dom'
import { item } from '../lib/conteudo'
import { useEstado } from '../lib/estado'
import { supabase } from '../lib/supabase'
import type { Classificacao, ModeloReceita, Preferencias } from '../types'

const TEXTO_MODELO: Record<ModeloReceita, string> = {
  assinatura: 'Filmes marcados como “Assinantes” e episódios a partir do 4º ficam bloqueados para quem não assina.',
  anuncios: 'Tudo liberado, com um anúncio curto antes de cada vídeo.',
  doacoes: 'Tudo gratuito, com um botão para apoiar o ministério.',
}

function Chave({ k, nome, desc }: { k: keyof Preferencias; nome: string; desc?: string }) {
  const { estado, mudarPrefs } = useEstado()
  const v = !!estado.prefs[k]
  return (
    <div className="set">
      <span>{nome}{desc && <span className="sm block">{desc}</span>}</span>
      <button className="sw" role="switch" aria-checked={v} aria-label={nome} onClick={() => mudarPrefs({ [k]: !v })} />
    </div>
  )
}

export default function Perfil() {
  const { estado, mudarPrefs, sessao, sair, diarioNaNuvem, definirDiarioNaNuvem, sincronizando, erroNuvem } = useEstado()
  const notas = Object.entries(estado.anotacoes).filter(([, v]) => v.trim())
  return (
    <div className="body">
      <h2 className="titulo-pagina">Perfil</h2>
      <div className="box">
        {sessao ? (
          <>
            <h3>Conta</h3>
            <div className="sm">{sessao.user.email}{sincronizando ? ' · sincronizando…' : ' · sincronizado'}</div>
            {erroNuvem && <div className="sm erro">Não foi possível sincronizar: {erroNuvem}</div>}
            <div className="set">
              <span>Guardar meu diário na nuvem<span className="sm block">Suas anotações de fé são dados sensíveis (LGPD). Sem isto, elas ficam só neste aparelho.</span></span>
              <button className="sw" role="switch" aria-checked={diarioNaNuvem} aria-label="Guardar meu diário na nuvem" onClick={() => definirDiarioNaNuvem(!diarioNaNuvem)} />
            </div>
            <button className="btn ghost" onClick={sair}>Sair</button>
          </>
        ) : (
          <>
            <h3>Visitante</h3>
            <div className="sm">{supabase ? 'Entre para guardar seu progresso, sua lista e seu diário em qualquer aparelho.' : 'Nesta versão de testes, tudo fica salvo só neste aparelho.'}</div>
            {supabase && <Link className="btn mt" to="/entrar">Entrar ou criar conta</Link>}
          </>
        )}
      </div>
      <div className="box">
        <h3>Testar modelo de receita</h3>
        <div className="sm">Ainda em definição. Troque o modelo e veja como o app muda.</div>
        <div className="seg">
          {([['assinatura', 'Assinatura'], ['anuncios', 'Anúncios'], ['doacoes', 'Doações']] as const).map(([k, n]) => (
            <button key={k} aria-pressed={estado.prefs.modeloReceita === k} onClick={() => mudarPrefs({ modeloReceita: k })}>{n}</button>
          ))}
        </div>
        <div className="small">{TEXTO_MODELO[estado.prefs.modeloReceita]}</div>
      </div>
      <div className="box">
        <Chave k="legendas" nome="Legendas" />
        <Chave k="autoplay" nome="Próximo episódio automático" desc="Contagem de 10 s no fim de cada episódio" />
        <Chave k="modoGrupo" nome="Modo grupo / célula" desc="Mostra o guia de discussão ao fim de cada episódio" />
        <Chave k="avisos" nome="Avisos de lançamento" desc="Novos episódios das séries que você segue" />
        <div className="set">
          <label htmlFor="max">Classificação máxima</label>
          <select id="max" value={estado.prefs.classificacaoMax} onChange={e => mudarPrefs({ classificacaoMax: e.target.value as Classificacao })}>
            {['12+', '14+', '16+'].map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
      </div>
      <div className="box">
        <h3>Meu diário</h3>
        {notas.length ? notas.map(([k, v]) => {
          const it = item(k)
          return it && <div className="diary" key={k}><b>{it.titulo}{it.serie ? ` · ${it.rotulo}` : ''}</b><div>{v}</div></div>
        }) : <div className="sm">Suas anotações das reflexões aparecem aqui. Só você vê.</div>}
      </div>
      <div className="box">
        <h3>Sobre o Parábola</h3>
        <div className="sm">Filmes curtos e séries em temporadas, gerados com IA e revisados por um conselho editorial, sobre temas da vida adulta: casamento, luto, trabalho, dependência e perdão.</div>
        <div className="row mt"><Link className="btn ghost" to="/termos">Termos de Uso</Link><Link className="btn ghost" to="/privacidade">Privacidade</Link></div>
      </div>
    </div>
  )
}
