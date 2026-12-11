import { Link } from 'react-router-dom'
import { itens } from '../data/itens'
import ItemCard from '../components/ItemCard'

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">Descubra o Maranhão</p>
            <h1 className="text-4xl font-black leading-tight md:text-6xl">Novos lugares.<br /><span className="text-cyan-400">Novas histórias.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">Explore destinos, conheça paisagens e encontre inspiração para sua próxima aventura.</p>
            <Link to="/listagem" className="mt-8 inline-flex rounded-full bg-cyan-400 px-6 py-3 font-black text-slate-950 transition hover:bg-cyan-300">Explorar destinos →</Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex h-48 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-800 text-7xl shadow-2xl md:h-60">🏝️</div>
            <div className="mt-8 flex h-48 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 to-orange-700 text-7xl shadow-2xl md:h-60">🏛️</div>
            <div className="flex h-36 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-800 text-6xl shadow-2xl">⛰️</div>
            <div className="mt-8 flex h-36 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-400 to-indigo-800 text-6xl shadow-2xl">🌊</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-sm font-bold uppercase tracking-widest text-cyan-700">Comece por aqui</p><h2 className="mt-1 text-2xl font-black md:text-3xl">Destinos em destaque</h2></div>
          <Link to="/listagem" className="font-bold text-cyan-700 hover:underline">Ver todos →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {itens.slice(0, 3).map((item) => <ItemCard key={item.id} item={item} />)}
        </div>
      </section>
    </div>
  )
}