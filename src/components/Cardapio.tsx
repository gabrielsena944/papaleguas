import { useState } from "react";
import { categorias } from "../cardapio";
import { Imagem } from "./Imagem";
import { Secao } from "./ui";

const real = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function Cardapio() {
  const [filtro, setFiltro] = useState("Todos");
  return (
    <Secao id="cardapio" rotulo="Direto da brasa" titulo="Nosso cardápio">
      <p className="-mt-8 mb-8 text-sm text-areia/70">Preços, porções e sobremesas demonstrativos, sujeitos a alteração.</p>
      <div role="group" aria-label="Filtrar por categoria" className="mb-10 flex flex-wrap gap-2">
        {["Todos", ...categorias.map(c => c.nome)].map(n =>
          <button key={n} type="button" aria-pressed={filtro === n} onClick={() => setFiltro(n)} className={`rounded-full border px-4 py-2.5 text-sm transition ${filtro === n ? "border-ouro bg-ouro font-bold text-carvao" : "border-white/20 hover:border-ouro"}`}>{n}</button>)}
      </div>
      {categorias.filter(c => filtro === "Todos" || c.nome === filtro).map(c =>
        <div key={c.nome} className="mb-14">
          <h3 className="titulo mb-6 border-b border-ouro/30 pb-3 text-2xl text-ouro">{c.nome}</h3>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.pratos.map(p =>
              <li key={p.nome} className="group overflow-hidden rounded-md border border-white/10 bg-white/[.03] transition hover:-translate-y-1 hover:border-ouro/60">
                <div className="h-48 overflow-hidden"><Imagem foto={p.foto} arte={p.arte} alt={p.nome} className="transition duration-700 group-hover:scale-105" /></div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3"><h4 className="titulo text-xl">{p.nome}</h4><span className="whitespace-nowrap font-bold text-ouro">{real.format(p.preco)}</span></div>
                  <p className="mt-2 text-sm text-areia/70">{p.desc}</p>
                </div>
              </li>)}
          </ul>
        </div>)}
    </Secao>
  );
}
