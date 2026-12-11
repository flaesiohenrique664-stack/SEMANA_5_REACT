import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-7 text-center text-sm text-slate-500">
        ExplorAí • Projeto acadêmico de React Router e SPA
      </footer>
    </div>
  )
}