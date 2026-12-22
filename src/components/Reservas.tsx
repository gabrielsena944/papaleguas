import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { CalendarCheck, Copy, MessageCircle } from "lucide-react";
import { contato, expediente } from "../dados";
import { Secao, botaoPrimario, botaoBorda } from "./ui";

const vazio = { nome: "", telefone: "", data: "", hora: "", pessoas: "2", obs: "" };
export type Reserva = typeof vazio;

export const hojeLocal = () => { const d = new Date(); return new Date(+d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };

export function validar(r: Reserva) {
  const e: Partial<Record<keyof Reserva, string>> = {};
  if (r.nome.trim().split(/\s+/).length < 2) e.nome = "Informe nome e sobrenome.";
  const n = r.telefone.replace(/\D/g, "").length;
  if (n < 10 || n > 11) e.telefone = "Informe o telefone com DDD (10 ou 11 dígitos).";
  if (!r.data) e.data = "Escolha a data."; else if (r.data < hojeLocal()) e.data = "A data não pode estar no passado.";
  if (!r.hora) e.hora = "Escolha o horário.";
  else if (r.data === hojeLocal() && r.hora <= new Date().toTimeString().slice(0, 5)) e.hora = "Esse horário já passou.";
  if (!e.hora && r.data) {
    const [abre, fecha] = expediente(r.data);
    if (r.hora < abre || r.hora > fecha) e.hora = `Nesse dia abrimos das ${abre} às ${fecha}.`;
  }
  const p = Number(r.pessoas);
  if (!Number.isInteger(p) || p < 1 || p > 40) e.pessoas = "De 1 a 40 pessoas.";
  return e;
}

export function Reservas() {
  const hot = (window as any).claude?.hot; // preserva o rascunho na prévia
  const [r, setR] = useState<Reserva>(() => ({ ...vazio, ...hot?.data }));
  const [erros, setErros] = useState<ReturnType<typeof validar>>({});
  const [pedido, setPedido] = useState("");
  const [copiado, setCopiado] = useState("");
  useEffect(() => { hot?.snapshot?.(() => r); }, [r]);

  const campo = (k: keyof Reserva) => ({
    id: k, name: k, value: r[k], "aria-invalid": !!erros[k], "aria-describedby": erros[k] ? `${k}-erro` : undefined,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setR({ ...r, [k]: e.target.value }); setPedido(""); setCopiado(""); },
    className: "mt-2 w-full rounded-sm border border-white/20 bg-carvao px-4 py-3 text-base outline-none focus:border-ouro aria-[invalid=true]:border-red-400",
  });
  const erro = (k: keyof Reserva) => erros[k] && <span id={`${k}-erro`} className="mt-1 block text-sm text-red-300">{erros[k]}</span>;

  function enviar(ev: FormEvent) {
    ev.preventDefault();
    const e = validar(r); setErros(e);
    const primeiro = Object.keys(e)[0];
    if (primeiro) { document.getElementById(primeiro)?.focus(); return; }
    setPedido(`Olá! Gostaria de solicitar uma reserva na PAPALÉGUAS.\nNome: ${r.nome.trim()}\nTelefone: ${r.telefone}\nData: ${r.data.split("-").reverse().join("/")}\nHorário: ${r.hora}\nPessoas: ${r.pessoas}${r.obs.trim() ? `\nObservações: ${r.obs.trim()}` : ""}`);
  }
  const copiar = () => Promise.resolve().then(() => navigator.clipboard.writeText(pedido)).then(() => setCopiado("Pedido copiado."), () => setCopiado("Não foi possível copiar. Selecione o texto acima."));

  return (
    <Secao id="reservas" rotulo="Sua mesa" titulo="Faça sua reserva" madeira>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="text-areia/80">
          <CalendarCheck aria-hidden size={40} className="mb-4 text-ouro" />
          <p>Preencha os dados para preparar o seu pedido de reserva.</p>
          <p className="mt-4 border-l-2 border-ouro pl-4 text-sm">O envio do formulário <strong>não confirma</strong> a reserva. Ela só vale depois da resposta da casa.</p>
        </div>
        <form noValidate onSubmit={enviar} className="grid gap-5 rounded-md border border-ouro/30 bg-black/70 p-6 sm:grid-cols-2">
          <label className="sm:col-span-2">Nome completo<input {...campo("nome")} autoComplete="name" />{erro("nome")}</label>
          <label>Telefone<input {...campo("telefone")} type="tel" autoComplete="tel" placeholder="(DDD) número" />{erro("telefone")}</label>
          <label>Quantidade de pessoas<input {...campo("pessoas")} type="number" min="1" max="40" />{erro("pessoas")}</label>
          <label>Data da reserva<input {...campo("data")} type="date" min={hojeLocal()} />{erro("data")}</label>
          <label>Horário<input {...campo("hora")} type="time" />{erro("hora")}</label>
          <label className="sm:col-span-2">Observações<textarea {...campo("obs")} rows={3} maxLength={300} /></label>
          <button type="submit" className={`${botaoPrimario} sm:col-span-2`}>Solicitar reserva</button>
          <div aria-live="polite" className="sm:col-span-2">
            {pedido && <div className="rounded-sm border border-ouro p-4">
              <p className="font-bold text-ouro">Pedido pronto, ainda não enviado nem confirmado.</p>
              <p className="mt-3 select-all whitespace-pre-line text-sm">{pedido}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" onClick={copiar} className={botaoBorda}><Copy aria-hidden size={16} />Copiar pedido</button>
                {contato.whatsapp
                  ? <a className={botaoPrimario} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(pedido)}`}><MessageCircle aria-hidden size={16} />Enviar pelo WhatsApp</a>
                  : <p className="w-full text-sm text-areia/70">O envio por WhatsApp será ativado quando o número real for cadastrado.</p>}
              </div>
              <p role="status" className="mt-2 text-sm">{copiado}</p>
            </div>}
          </div>
        </form>
      </div>
    </Secao>
  );
}
