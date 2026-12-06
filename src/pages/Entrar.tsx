import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { useEstado } from '../lib/estado'
import { supabase } from '../lib/supabase'

export default function Entrar() {
  const { sessao } = useEstado()
  const [email, setEmail] = useState('')
  const [aceite, setAceite] = useState(false)
  const [estado, setEstado] = useState<'' | 'enviando' | 'enviado' | string>('')
  if (sessao || !supabase) return <Navigate to="/perfil" replace />

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    setEstado('enviando')
    const { error } = await supabase!.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } })
    setEstado(error ? error.message : 'enviado')
  }
  return (
    <div className="body">
      <h2 className="titulo-pagina">Entrar</h2>
      {estado === 'enviado' ? (
        <div className="box"><h3>Confira seu e-mail</h3><div className="sm">Enviamos um link de acesso para {email}. Abra-o neste aparelho.</div></div>
      ) : (
        <form className="box form" onSubmit={enviar}>
          <label htmlFor="email">Seu e-mail</label>
          <input id="email" type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
          <label className="check"><input type="checkbox" checked={aceite} onChange={e => setAceite(e.target.checked)} required />
            <span>Li e aceito os Termos de Uso e a Política de Privacidade.</span></label>
          <button className="btn" disabled={estado === 'enviando' || !aceite}>{estado === 'enviando' ? 'Enviando…' : 'Receber link de acesso'}</button>
          {estado && estado !== 'enviando' && <div className="sm erro">Não deu certo: {estado}</div>}
          <div className="sm">Sem senha: você recebe um link por e-mail a cada acesso.</div>
        </form>
      )}
    </div>
  )
}
