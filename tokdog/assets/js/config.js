/* =========================================================================
   TOKDOG® PetShop — CONFIGURAÇÃO CENTRAL
   Edite APENAS este arquivo para mudar telefone, endereço, serviços,
   fotos e avaliações. Todo o site lê as informações daqui.
   ========================================================================= */
window.TOKDOG = {
  marca: "TOKDOG® PetShop",

  /* WhatsApp: só números, com 55 + DDD + número.
     ⚠ Confirme se este é o número com WhatsApp da loja. */
  whatsapp: "554131922000",
  telefoneExibicao: "(41) 3192-2000",
  mensagemPadrao: "Olá! Conheci a TOKDOG pelo site e gostaria de agendar um atendimento para meu pet.",
  /* {servico} é trocado pelo nome do serviço clicado */
  mensagemServico: "Olá! Conheci a TOKDOG pelo site e gostaria de agendar {servico} para meu pet.",

  endereco: {
    linha1: "R. Inglaterra, 474 – Sl 1 – Nações",
    linha2: "Fazenda Rio Grande – PR, 83823-008",
    completo: "R. Inglaterra, 474 - Sl 1 - Nações, Fazenda Rio Grande - PR, 83823-008, Brasil",
  },

  /* Deixe null enquanto não houver horário confirmado.
     Exemplo: [["Seg a Sex", "8h às 18h"], ["Sábado", "8h às 14h"]] */
  horarios: null,

  redes: {
    instagram: "https://www.instagram.com/tokdogpetshop/",
    facebook: "https://www.facebook.com/tokdogpet/",
    googleAvaliacoes: "https://www.google.com/maps/search/?api=1&query=TOKDOG%C2%AE+PetShop+Fazenda+Rio+Grande",
  },

  totalAvaliacoes: 516,
  /* Só preencha com a nota real do Google (ex.: 4.9). null = não exibe. */
  notaMedia: null,

  /* SERVIÇOS — "preco": null esconde o preço. Ex.: preco: "a partir de R$ 60" */
  servicos: [
    {
      id: "banho", destaque: true, icone: "bath",
      nome: "Banho",
      texto: "Higiene completa, sem pressa, e aquele cheirinho gostoso de pet recém-cuidado.",
      tags: ["produtos premium", "cromoterapia", "secagem com temperatura controlada", "banho sem pressa"],
      mensagem: "um banho",
      preco: null,
    },
    { id: "tosa", icone: "scissors", nome: "Tosa",
      texto: "Cuidado com o pelo e estilo, respeitando as características de cada raça e de cada pet.",
      mensagem: "uma tosa", preco: null },
    { id: "tosa-higienica", icone: "sparkle", nome: "Tosa higiênica",
      texto: "Atenção especial às áreas sensíveis, para mais higiene e conforto no dia a dia.",
      mensagem: "uma tosa higiênica", preco: null },
    { id: "hidratacao", icone: "drop", nome: "Hidratação",
      texto: "Pelagem macia, com brilho e leveza — o tratamento que deixa o pet recebendo elogios.",
      mensagem: "uma hidratação", preco: null },
    { id: "higiene", icone: "paw", nome: "Cuidados de higiene",
      texto: "Limpeza de orelhas, escovação de dentes e corte de unhas, com delicadeza.",
      mensagem: "cuidados de higiene (orelhas, dentes ou unhas)", preco: null },
  ],

  /* GALERIA — para adicionar uma foto, coloque o arquivo em assets/img/
     e acrescente uma linha. "formato": "grande" | "alto" | "largo" | "normal" */
  galeria: [
    { src: "assets/img/petisco", alt: "Spitz branco e caramelo com laço colorido ganhando petisco após o banho", formato: "grande" },
    { src: "assets/img/husky", alt: "Husky de olhos azuis durante o banho na TOKDOG", formato: "alto" },
    { src: "assets/img/secadora", alt: "Spitz alemão com laço rosa sorrindo dentro da secadora", formato: "alto" },
    { src: "assets/img/cromoterapia", alt: "Cachorro recebendo banho com cromoterapia verde e produto premium", formato: "alto" },
    { src: "assets/img/banho-sem-pressa", alt: "Bully relaxado com a língua de fora durante o banho tranquilo", formato: "alto" },
    { src: "assets/img/secagem", alt: "Cachorrinho branco de pelo fofo na secagem com temperatura controlada", formato: "grande" },
  ],

  /* AVALIAÇÕES — somente avaliações reais do Google.
     ⚠ Confirme a autorização para exibir o nome de cada cliente. */
  avaliacoes: [
    { nome: "Kamilla M.", quando: "há 4 meses", estrelas: 5,
      texto: "O meu cachorro frequenta o pet shop há quase 2 anos e eu só tenho elogios! O atendimento é excelente e toda a equipe trata ele com muito carinho e dedicação. É tão bem cuidado que fica eufórico toda vez que chega lá, o que para mim é a maior prova de que se sente feliz e seguro no ambiente. A hidratação do pelo dele fica impecável e vive recebendo elogios. Sou muito grata por todo o cuidado e recomendo de olhos fechados!" },
    { nome: "Letícia S.", quando: "há 1 mês", estrelas: 5,
      texto: "Eu amo mandar meus pets nesse espaço, eles são queridos demais, cuidadosos e entregam o melhor. Desde o momento em que buscam, até o momento em que entregam os dogs. O diferencial é realmente o amor pelo o que fazem. Recomendo muuuuito!" },
    { nome: "Vinicius S.", quando: "há 2 semanas", estrelas: 5,
      texto: "O melhor Pet da cidade, o trabalho e o cuidado que eles têm com os animais é simplesmente surpreendente, a Mel tenho certeza que adorou 🥰" },
    { nome: "Priscila R.", quando: "há 1 ano", estrelas: 5,
      texto: "Meu cachorro ama demais tomar banho na TokDog. Sem palavras para o atendimento, e o tratamento que eles dão. Meu golden tem muita alergia e com o shampoo que eles usam nunca tive problema. Simplesmente perfeitos 🤍" },
  ],
};
