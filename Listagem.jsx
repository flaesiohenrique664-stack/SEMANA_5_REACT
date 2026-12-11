import { useMemo, useState } from 'react'
import ItemCard from '../components/ItemCard'
import { itens } from '../data/itens'

export default function Listagem() {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const categorias = ['Todas', ...new Set(itens.map((item) => item.categoria))]

  const filtrados = useMemo(() => itens.filter((item) => {
    const correspondeBusca = `${item.nome} ${item.local}`.toLowerCase().includes(busca.toLowerCase())
    const correspondeCategoria = categoria === 'Todas' || item.categoria === categoria
    return correspondeBusca && correspondeCategoria
  }), [busca, categoria])

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-cyan-700">Explore</p>
      <h1 className="mt-1 text-3xl font-black md:text-4xl">Todos os destinos</h1>
      <p className="mt-2 text-slate-500">Encontre o lugar ideal para sua próxima experiência.</p>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <input value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Buscar por nome ou local..." className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
        <select value={categoria} onChange={(event) => setCategoria(event.target.value)} className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-cyan-500">
          {categorias.map((opcao) => <option key={opcao}>{opcao}</option>)}
        </select>
      </div>

      <p className="mb-4 mt-6 text-sm text-slate-500">{filtrados.length} destino(s) encontrado(s)</p>
      {filtrados.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((item) => <ItemCard key={item.id} item={item} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-4xl">🔎</p><p className="mt-3 font-bold">Nenhum destino encontrado</p><p className="text-sm text-slate-500">Tente mudar a busca ou a categoria.</p>
        </div>
      )}
    </section>
  )
}