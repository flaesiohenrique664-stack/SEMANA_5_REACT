import { Link } from 'react-router-dom'

export default function ItemCard({ item }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className={`flex h-36 items-center justify-center bg-gradient-to-br ${item.cor} text-6xl`}>
        <span role="img" aria-label={item.categoria}>{item.emoji}</span>
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">{item.categoria}</span>
          <span className="text-xs text-slate-500">{item.duracao}</span>
        </div>
        <h3 className="text-lg font-black">{item.nome}</h3>
        <p className="mt-1 text-sm text-slate-500">{item.local}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">{item.descricao}</p>
        <Link to={`/item/${item.id}`} className="mt-4 inline-flex items-center gap-2 font-bold text-cyan-700 hover:text-cyan-900">
          Ver detalhes <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}