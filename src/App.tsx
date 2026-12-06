import { useEffect, useRef } from 'react'
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ProvedorPlayer } from './components/Player'
import { ProvedorAviso, ProvedorEstado } from './lib/estado'
import Buscar from './pages/Buscar'
import Entrar from './pages/Entrar'
import FilmeDetalhe from './pages/FilmeDetalhe'
import Filmes from './pages/Filmes'
import Inicio from './pages/Inicio'
import Legal from './pages/Legal'
import Lista from './pages/Lista'
import Perfil from './pages/Perfil'
import SerieDetalhe from './pages/SerieDetalhe'
import Series from './pages/Series'

const ABAS = [
  ['/', 'Início', <path key="i" d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />],
  ['/filmes', 'Filmes', <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M10 9l5 3-5 3z" /></>],
  ['/series', 'Séries', <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M7 3h10M5 5h14" /></>],
  ['/buscar', 'Buscar', <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>],
  ['/lista', 'Minha lista', <path key="l" d="M6 3h12v18l-6-4-6 4z" />],
] as const

function Casca() {
  const main = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  useEffect(() => { main.current?.scrollTo(0, 0) }, [pathname])
  return (
    <div className="app">
      <div className="top">
        <NavLink className="logo" to="/">Parábola<small>filmes e séries de fé</small></NavLink>
        <NavLink className="me" to="/perfil" aria-label="Perfil"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg></NavLink>
      </div>
      <main ref={main}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/filmes" element={<Filmes />} />
          <Route path="/series" element={<Series />} />
          <Route path="/buscar" element={<Buscar />} />
          <Route path="/lista" element={<Lista />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="/termos" element={<Legal doc="termos" />} />
          <Route path="/privacidade" element={<Legal doc="privacidade" />} />
          <Route path="/filme/:id" element={<FilmeDetalhe />} />
          <Route path="/serie/:id" element={<SerieDetalhe />} />
          <Route path="*" element={<Inicio />} />
        </Routes>
      </main>
      <nav className="tabs">
        {ABAS.map(([to, nome, icone]) => (
          <NavLink key={to} to={to} end><svg viewBox="0 0 24 24">{icone}</svg>{nome}</NavLink>
        ))}
      </nav>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ProvedorEstado>
        <ProvedorAviso>
          <ProvedorPlayer>
            <Casca />
          </ProvedorPlayer>
        </ProvedorAviso>
      </ProvedorEstado>
    </HashRouter>
  )
}
