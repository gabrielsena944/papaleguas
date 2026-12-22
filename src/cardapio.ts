export type Prato = { nome: string; desc: string; preco: number; foto: string; arte: Arte };
export type Arte = "carne" | "costela" | "linguica" | "coracao" | "pao" | "prato" | "doce" | "brigadeiro" | "queijo" | "mesa" | "fogo";
export const categorias: { nome: string; pratos: Prato[] }[] = [
  { nome: "Cortes nobres", pratos: [
    { nome: "Picanha na brasa", desc: "Capa de gordura dourada e sal grosso, fatiada no ponto que você escolher. 400 g.", preco: 119.9, foto: "picanha", arte: "carne" },
    { nome: "Maminha", desc: "Corte macio e suculento, assado lentamente para preservar o sabor. 400 g.", preco: 84.9, foto: "maminha", arte: "carne" },
    { nome: "Fraldinha", desc: "Fibras marcantes e muito sabor, finalizada com manteiga de ervas. 400 g.", preco: 82.9, foto: "fraldinha", arte: "carne" },
    { nome: "Alcatra", desc: "Clássica e equilibrada, grelhada em brasa forte. 400 g.", preco: 79.9, foto: "alcatra", arte: "carne" },
  ]},
  { nome: "Fogo lento", pratos: [
    { nome: "Costela bovina", desc: "Horas perto da brasa até soltar do osso. 600 g.", preco: 96.9, foto: "costela", arte: "costela" },
    { nome: "Cupim", desc: "Marmoreio generoso, preparado devagar até desmanchar. 400 g.", preco: 92.9, foto: "cupim", arte: "carne" },
  ]},
  { nome: "Entradas na brasa", pratos: [
    { nome: "Linguiça artesanal", desc: "Temperada com ervas e servida com limão. 300 g.", preco: 34.9, foto: "linguica", arte: "linguica" },
    { nome: "Coração de frango", desc: "No espeto, bem temperado e tostado na medida. 250 g.", preco: 32.9, foto: "coracao", arte: "coracao" },
    { nome: "Pão de alho", desc: "Crocante por fora, cremoso por dentro. 4 unidades.", preco: 22.9, foto: "paoDeAlho", arte: "pao" },
  ]},
  { nome: "Acompanhamentos", pratos: [
    { nome: "Arroz, farofa e vinagrete", desc: "O trio brasileiro que completa a mesa. Serve 2 pessoas.", preco: 36.9, foto: "acompanhamentos", arte: "prato" },
  ]},
  { nome: "Sobremesas brasileiras", pratos: [
    { nome: "Pudim de leite", desc: "Cremoso, com calda de caramelo.", preco: 19.9, foto: "sobremesas", arte: "doce" },
    { nome: "Brigadeiro de colher", desc: "Chocolate intenso com granulado.", preco: 17.9, foto: "", arte: "brigadeiro" },
    { nome: "Romeu e Julieta", desc: "Queijo branco com goiabada cremosa.", preco: 18.9, foto: "", arte: "queijo" },
  ]},
];
