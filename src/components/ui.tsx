import type { ReactNode } from "react";

export const botao = "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-bold uppercase tracking-wider transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ouro";
export const botaoPrimario = `${botao} bg-brasa text-white hover:bg-brasa-clara hover:shadow-[0_10px_30px_-8px_#b4231f]`;
export const botaoBorda = `${botao} border border-ouro text-ouro hover:bg-ouro hover:text-carvao`;

export function Secao({ id, rotulo, titulo, children, madeira = false }:
  { id: string; rotulo: string; titulo: string; children: ReactNode; madeira?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={`scroll-mt-16 px-5 py-20 md:py-28 ${madeira ? "madeira" : ""}`}>
      <div className="revelar mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[.3em] text-ouro">{rotulo}</p>
        <h2 id={`${id}-t`} className="titulo mt-3 mb-12 text-4xl md:text-6xl">{titulo}</h2>
        {children}
      </div>
    </section>
  );
}
