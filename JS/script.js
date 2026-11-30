const nomeChatbot = "Nexora";

const mensagemInicial =
  "Olá! Sou a Nexora, sua assistente educacional. Como posso ajudar nos seus estudos?";

let historicoConversas = [];

function iniciarChatbot() {
  carregarHistorico();

  console.log(nomeChatbot + " iniciada!");
  console.log(mensagemInicial);
  console.log("Histórico carregado:", historicoConversas);
}

function capturarMensagem(mensagem) {
  if (typeof mensagem !== "string") {
    return "";
  }

  mensagem = mensagem.trim().toLowerCase();

  if (mensagem === "") {
    return "";
  }

  mensagem = mensagem.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  return mensagem;
}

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

  if (assunto === "substantivo") {
    return "Substantivo é a classe de palavras que dá nome aos seres, objetos, lugares, sentimentos e ideias.";
  }

  if (assunto === "verbo") {
    return "Verbo é a classe de palavras que indica ações, estados ou fenômenos da natureza.";
  }

  if (assunto === "adjetivo") {
    return "Adjetivo é a classe de palavras que caracteriza ou atribui uma qualidade ao substantivo.";
  }

  return "Desculpe, ainda não tenho uma resposta para essa pergunta.";
}

function salvarHistorico() {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem("historicoNexora", JSON.stringify(historicoConversas));
  }
}

function carregarHistorico() {
  if (typeof localStorage !== "undefined") {
    const historicoSalvo = localStorage.getItem("historicoNexora");

    if (historicoSalvo) {
      try {
        const dados = JSON.parse(historicoSalvo);

        if (Array.isArray(dados)) {
          historicoConversas = dados;
        }
      } catch (erro) {
        historicoConversas = [];
      }
    }
  }
}

function processarMensagem(mensagem) {
  const mensagemTratada = capturarMensagem(mensagem);

  if (mensagemTratada === "") {
    return "Digite uma mensagem válida.";
  }

  const resposta = buscarResposta(mensagemTratada);

  historicoConversas.push({
    usuario: mensagem,
    chatbot: resposta,
  });

  salvarHistorico();

  return resposta;
}

iniciarChatbot();

console.log(processarMensagem("O que é substantivo?"));
console.log(processarMensagem("O que é verbo?"));
console.log(processarMensagem("O que é adjetivo?"));
console.log(processarMensagem("O que é pronome?"));
