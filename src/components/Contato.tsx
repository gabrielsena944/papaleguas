import { useState } from "react";
import { AtSign, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { contato } from "../dados";
import { Secao, botaoBorda, botaoPrimario } from "./ui";

const Demo = () => <span className="ml-2 rounded-sm bg-ouro px-1.5 py-0.5 text-[10px] font-bold uppercase text-carvao">demonstrativo</span>;

export function Contato() {
  const [aviso, setAviso] = useState("");
  const acao = (url: string, texto: string, falta: string, Icone: typeof MapPin, estilo: string) => url
    ? <a href={url} target="_blank" rel="noopener noreferrer" className={estilo}><Icone aria-hidden size={18} />{texto}</a>
    : <button type="button" className={estilo} onClick={() => setAviso(falta)}><Icone aria-hidden size={18} />{texto}</button>;
  return (
    <Secao id="contato" rotulo="Venha nos visitar" titulo="Localização e contato">
      <div className="grid gap-10 md:grid-cols-2">
        <dl className="space-y-6">
          <div><dt className="flex items-center gap-2 font-bold text-ouro"><MapPin aria-hidden size={18} />Endereço</dt><dd className="mt-1">{contato.endereco}</dd></div>
          <div><dt className="flex items-center gap-2 font-bold text-ouro"><Phone aria-hidden size={18} />Telefone</dt><dd className="mt-1">{contato.telefone || <>(00) 00000-0000<Demo /></>}</dd></div>
          <div><dt className="flex items-center gap-2 font-bold text-ouro"><Clock aria-hidden size={18} />Horários</dt>
            <dd className="mt-2">{contato.horarios.map(([d, h]) => <p key={d} className="flex justify-between gap-4 border-b border-white/10 py-2 text-sm"><span>{d}</span><span className="text-right">{h}</span></p>)}</dd></div>
        </dl>
        <div className="madeira flex flex-col justify-center gap-4 rounded-md border border-ouro/30 p-8">
          {acao(contato.endereco && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Churrascaria Papaléguas, ${contato.endereco}`)}`, "Abrir no Google Maps", "O endereço real ainda não foi informado.", MapPin, botaoPrimario)}
          {acao(contato.whatsapp && `https://wa.me/${contato.whatsapp}`, "WhatsApp", "O número de WhatsApp ainda não foi informado.", MessageCircle, botaoBorda)}
          {acao(contato.instagram && `https://instagram.com/${contato.instagram}`, "Instagram", `Procure por "${contato.instagramNome}" no Instagram.`, AtSign, botaoBorda)}
          <p className="text-center text-sm">Instagram: @{contato.instagram}</p>
          <p role="status" className="text-center text-sm text-areia/80">{aviso}</p>
        </div>
      </div>
    </Secao>
  );
}
