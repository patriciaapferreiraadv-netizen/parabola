import { CartaoFilme, CartaoSerie } from '../components/Cartoes'
import { filme, serie } from '../lib/conteudo'
import { useEstado } from '../lib/estado'

export default function Lista() {
  const { estado } = useEstado()
  const itens = estado.lista.map(k => {
    const [tipo, id] = k.split(':')
    if (tipo === 's') { const s = serie(id); return s && <CartaoSerie key={k} s={s} /> }
    const f = filme(id)
    return f && <CartaoFilme key={k} f={f} />
  }).filter(Boolean)
  return (
    <>
      <div className="head"><h2>Minha lista</h2></div>
      {itens.length ? <div className="grid" style={{ marginTop: 12 }}>{itens}</div>
        : <div className="empty"><h2>Sua lista está vazia</h2>Toque em “Salvar” na página de um filme ou série para guardar aqui.</div>}
    </>
  )
}
