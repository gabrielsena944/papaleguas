# PAPALÉGUAS Churrascaria

## Rodar
    npm install
    npm run dev      # desenvolvimento
    npm run build    # gera a pasta dist/ para publicar

## Antes de publicar
- `src/dados.ts`: endereço, telefone, WhatsApp, Instagram, horários e fotos.
- `src/cardapio.ts`: pratos, porções e preços reais.
- Fotos: em `public/fotos/`, de preferência WebP, até ~250 KB cada (a principal em 1920 px de largura).
- Remova os avisos "demonstrativo" (rodapé, cardápio e horários).
- No `index.html`, adicione o link canônico, a imagem de compartilhamento e os dados estruturados (Restaurant) com o domínio real.

## Reservas
Não há servidor: o formulário monta o texto do pedido, para copiar ou enviar por WhatsApp. Nada é confirmado automaticamente.
