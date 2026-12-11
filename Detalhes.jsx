import { Link, useParams } from 'react-router-dom'
import { itens } from '../data/itens'

export default function Detalhes() {
  const { id } = useParams()
  const item = itens.find((destino) => destino.id === id)

  if (!item) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20 text-center">
        <p className="text-5xl">🧭</p>
        <h1 className="mt-4 text-3xl font-black">Destino não encontrado</h1>
        <p className="mt-2 text-slate-500">Não encontramos um destino com o ID {id}.</p>
        <Link to="/listagem" className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 font-bold text-white hover:bg-cyan-700">Voltar para destinos</Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-5xl px-5 py-12">
      <Link to="/listagem" className="font-bold text-cyan-700 hover:underline">← Voltar para destinos</Link>
      <div className={`mt-6 flex min-h-64 items-center justify-center rounded-3xl bg-gradient-to-br ${item.cor} text-8xl shadow-lg md:min-h-80`}>
        <span role="img" aria-label={item.categoria}>{item.emoji}</span>
      </div>
      <div className="mx-auto max-w-3xl py-8">
        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">{item.categoria}</span>
        <h1 className="mt-4 text-3xl font-black md:text-5xl">{item.nome}</h1>
        <p className="mt-2 text-slate-500">📍 {item.local}</p>
        <p className="mt-6 text-lg leading-relaxed text-slate-700">{item.descricao}</p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Tempo sugerido</p><p className="mt-1 font-black">{item.duracao}</p></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Destaque</p><p className="mt-1 font-black">{item.destaque}</p></div>
        </div>
        <p className="mt-6 text-xs text-slate-400">ID do item na URL: <code className="rounded bg-slate-200 px-2 py-1">{id}</code></p>
      </div>
    </section>
  )
}