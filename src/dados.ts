// EDITE AQUI os dados reais. Campo vazio = o site avisa que é demonstrativo.
export const contato = {
  endereco: "BR-135, 126 - Tibiri, São Luís - MA",
  telefone: "",            // ex.: "(00) 90000-0000"
  whatsapp: "",            // só números com DDI e DDD, ex.: "5500900000000"
  instagram: "papaleguaschurrascaria",
  instagramNome: "Papaléguas churrascaria",
  horarios: [
    ["Segunda a sexta", "7h45 às 16h15"],
    ["Sábado e domingo", "8h às 15h"],
  ] as [string, string][],
};

// Fotos reais: coloque o arquivo em public/fotos e escreva o caminho (ex.: "fotos/picanha.webp").
// Vazio = aparece uma ilustração no lugar.
export const fotos: Record<string, string> = {
  hero: "", picanha: "", costela: "", maminha: "", fraldinha: "", alcatra: "", cupim: "",
  linguica: "", coracao: "", paoDeAlho: "", acompanhamentos: "", sobremesas: "",
  grelha: "", fatiada: "", churrasqueiro: "", ambiente: "", mesas: "", mesaPosta: "",
};

// Horário de funcionamento usado na reserva (data no formato AAAA-MM-DD).
export function expediente(data: string): [string, string] {
  const dia = new Date(`${data}T12:00:00`).getDay();
  return dia === 0 || dia === 6 ? ["08:00", "15:00"] : ["07:45", "16:15"];
}
