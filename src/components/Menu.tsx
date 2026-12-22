import { useEffect, useState } from "react";
import { Flame, Menu as Abrir, X } from "lucide-react";
import { ir } from "../ir";

const links = [["cardapio", "Cardápio"], ["historia", "Nossa história"], ["galeria", "Galeria"], ["reservas", "Reservas"], ["contato", "Contato"]];

export function Menu() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 40);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    addEventListener("scroll", f, { passive: true }); addEventListener("keydown", esc);
    return () => { removeEventListener("scroll", f); removeEventListener("keydown", esc); };
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${rolou || aberto ? "bg-carvao/95 shadow-lg backdrop-blur" : "bg-gradient-to-b from-black/80 to-transparent"}`}>
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" onClick={ir("inicio")} className="titulo flex items-center gap-2 text-2xl text-ouro"><Flame aria-hidden className="text-brasa-clara" />PAPALÉGUAS</a>
        <ul className="hidden gap-7 text-sm lg:flex">
          {links.map(([id, n]) => <li key={id}><a href={`#${id}`} onClick={ir(id)} className="py-2 transition-colors hover:text-ouro">{n}</a></li>)}
        </ul>
        <button type="button" className="p-2 lg:hidden" aria-expanded={aberto} aria-controls="menu-celular" aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto(!aberto)}>{aberto ? <X /> : <Abrir />}</button>
      </nav>
      {aberto && <ul id="menu-celular" className="border-t border-white/10 px-5 pb-4 lg:hidden">
        {links.map(([id, n]) => <li key={id}><a href={`#${id}`} onClick={e => { setAberto(false); ir(id)(e); }} className="block py-3.5">{n}</a></li>)}
      </ul>}
    </header>
  );
}
