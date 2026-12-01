function identificarAssunto(mensagem) {
  if (mensagem.includes("substantivo")) {
    return "substantivo";
  }

  if (mensagem.includes("verbo")) {
    return "verbo";
  }

  if (mensagem.includes("adjetivo")) {
    return "adjetivo";
  }

  if (mensagem.includes("pronome")) {
    return "pronome";
  }

  if (mensagem.includes("adverbio")) {
    return "adverbio";
  }

  if (mensagem.includes("preposicao")) {
    return "preposicao";
  }

  if (mensagem.includes("conjuncao")) {
    return "conjuncao";
  }

  if (mensagem.includes("artigo")) {
    return "artigo";
  }

  return "desconhecido";
}

function buscarResposta(mensagem) {
  const assunto = identificarAssunto(mensagem);

  const respostas = {
    substantivo:
      "Substantivo é a classe de palavras que dá nome aos seres, objetos, lugares, sentimentos e ideias.",

    verbo:
      "Verbo é a classe de palavras que indica ações, estados ou fenômenos da natureza.",

    adjetivo:
      "Adjetivo é a classe de palavras que caracteriza ou atribui uma qualidade ao substantivo.",

    pronome: "Pronome é a palavra que acompanha ou substitui um substantivo.",

    adverbio:
      "Advérbio é a palavra que modifica um verbo, um adjetivo ou outro advérbio.",

    preposicao:
      "Preposição é a palavra que estabelece uma relação entre dois termos da oração.",

    conjuncao:
      "Conjunção é a palavra que conecta orações ou termos semelhantes.",

    artigo:
      "Artigo é a palavra que acompanha o substantivo, definindo ou indefinindo seu sentido.",
  };

  if (respostas[assunto]) {
    return respostas[assunto];
  }

  return "Desculpe, ainda não tenho uma resposta para essa pergunta. Tente perguntar sobre substantivos, verbos, adjetivos ou outras classes gramaticais.";
}
