// Os botões da oferta direcionam para o checkout configurado abaixo.
const demonstracao = false;
const depoimentosLeitoras = [
  {
    nome: "Maria Luiza",
    local: "PR",
    foto: "depoimento-maria-luiza.png",
    texto: "Fiquei maravilhada com o conteúdo do guia. É uma leitura muito leve que traz muitas reflexões pra situações que já vivi, ainda não li tudo, mas até agora só tenho a agradecer."
  },
  {
    nome: "Fabiana Caldeira",
    local: "BH",
    foto: "depoimento-fabiana.jpeg",
    texto: "Já recomendei pra todas as minhas amigas. Muito impressionante a identificação que tive com a palavra do livro...amei demais e certamente sou uma nova pessoa agora."
  },
  {
    nome: "Solange Paiva",
    local: "RJ",
    foto: "depoimento-solange.jpeg",
    texto: "Queria muito ter achado isso aqui antes!!! Pra mim o guia é algo necessário na vida de todo mundo. Vc sai transformado!!"
  }
];
const ofertaReal = {
  checkoutUrl: "https://pay.hotmart.com/U108549009F?checkoutMode=10",
  preco: "",
  precoReferencia: "",
  garantiaDias: 0,
  depoimentos: depoimentosLeitoras
};

const ofertaExemplo = {
  preco: "R$ 47,00",
  precoReferencia: "R$ 97,00",
  checkoutUrl: "",
  garantiaDias: 7,
  depoimentos: depoimentosLeitoras
};

const oferta = {
  demonstracao,
  titulo: "As 7 Dores Silenciosas",
  subtitulo: "Como Curar a Alma",
  formato: "Guia digital de leitura, escrita e oração",
  ...(demonstracao ? ofertaExemplo : ofertaReal)
};
