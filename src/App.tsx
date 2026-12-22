import { useEffect } from "react";
import { Flame, HeartHandshake, Leaf, Users } from "lucide-react";
import { Menu } from "./components/Menu";
import { Imagem } from "./components/Imagem";
import { Cardapio } from "./components/Cardapio";
import { Reservas } from "./components/Reservas";
import { Contato } from "./components/Contato";
import { Secao, botaoPrimario, botaoBorda } from "./components/ui";
import type { Arte } from "./cardapio";
import { fotos } from "./dados";
import { ir } from "./ir";

const valores = [
  [Flame, "Tradição na brasa", "O churrasco brasileiro feito com sal grosso, fogo e paciência."],
  [Leaf, "Ingredientes de qualidade", "Carnes selecionadas e acompanhamentos preparados com cuidado."],
  [HeartHandshake, "Acolhimento", "Um atendimento atencioso, para você se sentir em casa."],
  [Users, "Momentos em família", "Mesa farta, boa conversa e tempo para aproveitar juntos."],
] as const;

const galeria: [string, Arte, string][] = [
  ["grelha", "fogo", "Carnes na churrasqueira"], ["fatiada", "carne", "Picanha fatiada"], ["churrasqueiro", "costela", "Churrasqueiro preparando carnes"],
  ["ambiente", "mesa", "Ambiente interno"], ["mesas", "mesa", "Mesas organizadas"], ["mesaPosta", "prato", "Acompanhamentos brasileiros"],
];

export function App() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visivel"); o.unobserve(e.target); } }), { rootMargin: "0px 0px -60px" });
    document.querySelectorAll(".revelar").forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("oculto"); o.observe(el); } });
    return () => o.disconnect();
  }, []);
  return (
    <>
      <a href="#conteudo" onClick={ir("conteudo")} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-ouro focus:p-3 focus:text-carvao">Pular para o conteúdo</a>
      <Menu />
      <main id="conteudo">
        <section id="inicio" className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-16">
          <div className="absolute inset-0"><Imagem foto="hero" arte="carne" alt="Picanha sendo preparada na churrasqueira" prioridade /></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
          {!fotos.hero && <div aria-hidden className="faiscas absolute inset-0">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 9) * 0.6}s`, animationDuration: `${4 + (i % 5)}s` }} />)}</div>}
          <div className="entrada relative mx-auto w-full max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[.3em] text-ouro">Churrascaria brasileira</p>
            <h1 className="titulo logo my-4 text-[clamp(2.75rem,11vw,8.5rem)] leading-none">PAPALÉGUAS</h1>
            <p className="titulo max-w-2xl text-2xl italic md:text-4xl">O verdadeiro sabor do churrasco brasileiro</p>
            <p className="mt-5 max-w-lg text-areia/80">Carnes selecionadas, sabor incomparável e momentos especiais à mesa.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#cardapio" onClick={ir("cardapio")} className={botaoPrimario}>Conheça nosso cardápio</a>
              <a href="#reservas" onClick={ir("reservas")} className={botaoBorda}>Faça sua reserva</a>
            </div>
          </div>
        </section>
        <Cardapio />
        <Secao id="historia" rotulo="Quem somos" titulo="Nossa história" madeira>
          <p className="max-w-3xl text-lg leading-relaxed text-areia/90">A PAPALÉGUAS nasce para celebrar um dos rituais mais queridos do Brasil: reunir pessoas ao redor da brasa. Cada corte recebe preparo cuidadoso, do tempero ao ponto, e cada visita é pensada para ser um encontro sem pressa, com sabor, calor humano e lembranças para levar.</p>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map(([I, t, d]) => <li key={t} className="rounded-md border border-ouro/30 bg-black/60 p-6"><I aria-hidden className="mb-4 text-ouro" /><h3 className="titulo text-xl">{t}</h3><p className="mt-2 text-sm text-areia/75">{d}</p></li>)}
          </ul>
        </Secao>
        <Secao id="galeria" rotulo="Um pouco da casa" titulo="Galeria">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galeria.map(([f, a, l]) => <li key={f}><figure className="group overflow-hidden rounded-md border border-white/10"><div className="aspect-[4/3] overflow-hidden"><Imagem foto={f} arte={a} alt={l} className="transition duration-700 group-hover:scale-110" /></div><figcaption className="bg-white/[.04] px-4 py-3 text-sm">{l}</figcaption></figure></li>)}
          </ul>
        </Secao>
        <Reservas />
        <Contato />
      </main>
      <footer className="border-t border-ouro/30 px-5 py-10 text-center text-sm text-areia/60">
        <p className="titulo mb-2 text-2xl text-ouro">PAPALÉGUAS</p>
        <p>Churrascaria brasileira · BR-135, 126 - Tibiri, São Luís - MA</p>
        <p className="mt-1">Site em versão demonstrativa</p>
      </footer>
    </>
  );
}
