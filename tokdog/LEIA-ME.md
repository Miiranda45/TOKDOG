# Site TOKDOG® PetShop

Site estático: não precisa de servidor especial nem de build. Para abrir no computador, dê dois cliques no `index.html`.

## Onde editar
Tudo o que muda com frequência está em **`assets/js/config.js`**:
- `whatsapp`: número usado em TODOS os botões (formato `55DDDNUMERO`)
- `horarios`: preencha quando tiver o horário confirmado (com `null`, o site mostra "Consulte pelo WhatsApp")
- `notaMedia`: preencha só com a nota real do Google
- `servicos`: nome, texto, ícone, mensagem do WhatsApp e `preco` (com `null`, o preço não aparece)
- `galeria`: para adicionar uma foto, coloque `nome.jpg` e `nome.webp` em `assets/img/` e acrescente uma linha
- `avaliacoes`: depoimentos reais do Google

## Antes de publicar
1. Confirme se o (41) 3192-2000 recebe WhatsApp.
2. Confirme a autorização para exibir os nomes dos clientes nas avaliações.
3. Troque `https://www.tokdog.com.br/` no `index.html` pelo domínio real (tag canonical).

## Como publicar (grátis)
Netlify Drop (app.netlify.com/drop): arraste a pasta inteira. Também funciona no Vercel, no GitHub Pages ou em qualquer hospedagem comum.
