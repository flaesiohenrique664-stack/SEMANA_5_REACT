import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/listagem', label: 'Destinos' },
]

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 text-white shadow-lg backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Navegação principal">
        <NavLink to="/" className="text-xl font-black tracking-tight">
          Explor<span className="text-cyan-400">Aí</span><span className="ml-2 text-xs font-medium text-slate-400">MARANHÃO</span>
        </NavLink>
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-semibold transition sm:px-4 ${
                  isActive ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >{link.label}</NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}