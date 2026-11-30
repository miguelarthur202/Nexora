const nomeChatbot = "Nexora";

const mensagemInicial =
  "Olá! Sou a Nexora, sua assistente educacional. Como posso ajudar nos seus estudos?";

let historicoConversas = [];

let campoMensagem = null;
let botaoEnviar = null;
let areaMensagens = null;

function capturarMensagem(mensagem) {
  if (typeof mensagem !== "string") {
    return "";
  }

  mensagem = mensagem.trim().toLowerCase();

  if (mensagem === "") {
    return "";
  }

  return mensagem.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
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

function salvarHistorico() {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(
        "historicoNexora",
        JSON.stringify(historicoConversas),
      );
    }
  } catch (erro) {
    console.error("Não foi possível salvar o histórico:", erro);
  }
}

function carregarHistorico() {
  try {
    if (typeof localStorage === "undefined") {
      return;
    }

    const historicoSalvo = localStorage.getItem("historicoNexora");

    if (historicoSalvo) {
      const dados = JSON.parse(historicoSalvo);

      if (Array.isArray(dados)) {
        historicoConversas = dados;
      }
    }
  } catch (erro) {
    console.error("Não foi possível carregar o histórico:", erro);
    historicoConversas = [];
  }
}

function adicionarMensagemNaTela(remetente, mensagem) {
  if (!areaMensagens) {
    console.warn("A área de mensagens não foi encontrada no HTML.");
    return;
  }

  const elementoMensagem = document.createElement("div");

  elementoMensagem.classList.add("mensagem", remetente);
  elementoMensagem.textContent = mensagem;

  areaMensagens.appendChild(elementoMensagem);

  areaMensagens.scrollTop = areaMensagens.scrollHeight;
}

function exibirHistorico() {
  if (!areaMensagens) {
    return;
  }

  areaMensagens.innerHTML = "";

  historicoConversas.forEach((conversa) => {
    adicionarMensagemNaTela("usuario", conversa.usuario);
    adicionarMensagemNaTela("chatbot", conversa.chatbot);
  });
}

function processarMensagem(mensagem) {
  const mensagemTratada = capturarMensagem(mensagem);

  if (mensagemTratada === "") {
    return "Digite uma mensagem válida.";
  }

  return buscarResposta(mensagemTratada);
}

function enviarMensagem() {
  if (!campoMensagem) {
    console.warn("Campo de mensagem não encontrado.");
    return;
  }

  const mensagemOriginal = campoMensagem.value;
  const mensagemTratada = capturarMensagem(mensagemOriginal);

  if (mensagemTratada === "") {
    return;
  }

  const resposta = processarMensagem(mensagemOriginal);

  historicoConversas.push({
    usuario: mensagemOriginal.trim(),
    chatbot: resposta,
  });

  adicionarMensagemNaTela("usuario", mensagemOriginal.trim());
  adicionarMensagemNaTela("chatbot", resposta);

  salvarHistorico();

  campoMensagem.value = "";
  campoMensagem.focus();
}

function configurarElementos() {
  campoMensagem = document.getElementById("mensagemUsuario");
  botaoEnviar = document.getElementById("btnEnviar");
  areaMensagens = document.getElementById("areaMensagens");

  if (!campoMensagem || !botaoEnviar || !areaMensagens) {
    console.warn(
      "Não foi possível conectar a Nexora. Verifique os IDs do HTML: mensagemUsuario, btnEnviar e areaMensagens.",
    );
    return;
  }

  botaoEnviar.addEventListener("click", enviarMensagem);

  campoMensagem.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter" && !evento.shiftKey) {
      evento.preventDefault();
      enviarMensagem();
    }
  });
}

function iniciarChatbot() {
  carregarHistorico();

  console.log(nomeChatbot + " iniciada!");
  console.log(mensagemInicial);

  if (typeof document !== "undefined") {
    configurarElementos();

    if (campoMensagem && botaoEnviar && areaMensagens) {
      exibirHistorico();

      if (historicoConversas.length === 0) {
        adicionarMensagemNaTela("chatbot", mensagemInicial);
      }
    }
  }

  console.log("Histórico carregado:", historicoConversas);
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarChatbot);
  } else {
    iniciarChatbot();
  }
} else {
  console.log("Ambiente de teste JavaScript iniciado.");
  iniciarChatbot();

  console.log(processarMensagem("O que é substantivo?"));
  console.log(processarMensagem("O que é verbo?"));
  console.log(processarMensagem("O que é adjetivo?"));
}
