import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="text-6xl font-black text-cyan-600">404</p>
      <h1 className="mt-3 text-2xl font-black">Página não encontrada</h1>
      <p className="mt-2 text-slate-500">O endereço acessado não existe nesta aplicação.</p>
      <Link to="/" className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 font-bold text-white hover:bg-cyan-700">Voltar ao início</Link>
    </section>
  )
}