const nomeChatbot = "Nexora";

const mensagemInicial =
  "Olá! Sou a Nexora, sua assistente educacional. Como posso ajudar nos seus estudos?";

const limiteHistorico = 100;

let historicoConversas = [];

let campoMensagem = null;
let botaoEnviar = null;
let areaMensagens = null;
let listaHistorico = null;
let botaoLimpar = null;
let temporizadorDestaque = null;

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

function truncarTexto(texto, limite) {
  texto = String(texto);

  if (texto.length <= limite) {
    return texto;
  }

  return texto.slice(0, limite - 1) + "…";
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

function adicionarMensagemNaTela(remetente, mensagem, indice) {
  if (!areaMensagens) {
    console.warn("A área de mensagens não foi encontrada no HTML.");
    return;
  }

  const elementoMensagem = document.createElement("div");

  elementoMensagem.classList.add("mensagem", remetente);
  elementoMensagem.textContent = mensagem;

  if (indice !== undefined) {
    elementoMensagem.dataset.indice = String(indice);
  }

  areaMensagens.appendChild(elementoMensagem);

  areaMensagens.scrollTop = areaMensagens.scrollHeight;
}

function exibirHistorico() {
  if (!areaMensagens) {
    return;
  }

  areaMensagens.innerHTML = "";

  historicoConversas.forEach((conversa, indice) => {
    adicionarMensagemNaTela("usuario", conversa.usuario, indice);
    adicionarMensagemNaTela("nexora", conversa.chatbot, indice);
  });
}

function exibirConversa(indice) {
  if (!areaMensagens || !historicoConversas[indice]) {
    return;
  }

  if (listaHistorico) {
    const itens = listaHistorico.querySelectorAll(".list-group-item");

    itens.forEach((item) => {
      item.classList.remove("active");
    });

    const itemAtivo = listaHistorico.querySelector(
      '[data-indice="' + indice + '"]',
    );

    if (itemAtivo) {
      itemAtivo.classList.add("active");
    }
  }

  // A conversa completa continua na tela: só rolamos até a pergunta escolhida
  const mensagens = areaMensagens.querySelectorAll(
    '.mensagem[data-indice="' + indice + '"]',
  );

  if (mensagens.length === 0) {
    return;
  }

  areaMensagens
    .querySelectorAll(".mensagem.destaque")
    .forEach((mensagem) => mensagem.classList.remove("destaque"));

  mensagens.forEach((mensagem) => mensagem.classList.add("destaque"));

  const topoMensagem = mensagens[0].getBoundingClientRect().top;
  const topoArea = areaMensagens.getBoundingClientRect().top;

  areaMensagens.scrollTo({
    top: areaMensagens.scrollTop + (topoMensagem - topoArea) - 12,
    behavior: "smooth",
  });

  clearTimeout(temporizadorDestaque);
  temporizadorDestaque = setTimeout(function () {
    mensagens.forEach((mensagem) => mensagem.classList.remove("destaque"));
  }, 2000);
}

function destacarUltimaConversa() {
  if (!listaHistorico) {
    return;
  }

  const itens = listaHistorico.querySelectorAll(".list-group-item");

  itens.forEach((item) => {
    item.classList.remove("active");
  });

  const ultimo = itens[itens.length - 1];

  if (ultimo) {
    ultimo.classList.add("active");
  }
}

function renderizarListaHistorico() {
  if (!listaHistorico) {
    return;
  }

  listaHistorico.innerHTML = "";

  if (historicoConversas.length === 0) {
    const itemVazio = document.createElement("li");
    itemVazio.className = "list-group-item sem-historico";
    itemVazio.textContent = "Nenhuma conversa ainda.";
    listaHistorico.appendChild(itemVazio);
    return;
  }

  historicoConversas.forEach((conversa, indice) => {
    const item = document.createElement("li");
    item.className = "list-group-item";
    item.dataset.indice = String(indice);
    item.textContent = truncarTexto(conversa.usuario, 42);
    item.title = conversa.usuario;
    item.tabIndex = 0;
    item.setAttribute("role", "button");

    item.addEventListener("click", function () {
      exibirConversa(indice);
    });

    item.addEventListener("keydown", function (evento) {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        exibirConversa(indice);
      }
    });

    listaHistorico.appendChild(item);
  });
}

function processarMensagem(mensagem) {
  const mensagemTratada = capturarMensagem(mensagem);

  if (mensagemTratada === "") {
    return "Digite uma mensagem válida.";
  }

  // A busca recebe o texto original (só com trim): ela mesma normaliza os
  // acentos e precisa deles para diferenciar "por quê" de "porquê".
  return buscarResposta(mensagem.trim());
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

  if (historicoConversas.length > limiteHistorico) {
    historicoConversas.splice(0, historicoConversas.length - limiteHistorico);
    exibirHistorico();
  } else {
    const indice = historicoConversas.length - 1;

    adicionarMensagemNaTela("usuario", mensagemOriginal.trim(), indice);
    adicionarMensagemNaTela("nexora", resposta, indice);
  }

  salvarHistorico();
  renderizarListaHistorico();
  destacarUltimaConversa();

  campoMensagem.value = "";
  campoMensagem.focus();
}

function limparHistorico() {
  if (historicoConversas.length === 0) {
    return;
  }

  if (!window.confirm("Apagar todo o histórico de conversas?")) {
    return;
  }

  historicoConversas = [];

  try {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem("historicoNexora");
    }
  } catch (erro) {
    console.error("Não foi possível limpar o histórico:", erro);
  }

  areaMensagens.innerHTML = "";
  adicionarMensagemNaTela("nexora", mensagemInicial);
  renderizarListaHistorico();
}

function configurarElementos() {
  campoMensagem = document.getElementById("mensagemUsuario");
  botaoEnviar = document.getElementById("btnEnviar");
  areaMensagens = document.getElementById("areaMensagens");
  listaHistorico = document.getElementById("listaHistorico");
  botaoLimpar = document.getElementById("btnLimparHistorico");

  if (!campoMensagem || !botaoEnviar || !areaMensagens) {
    console.warn(
      "Não foi possível conectar a Nexora. Verifique os IDs do HTML.",
    );
    return;
  }

  botaoEnviar.addEventListener("click", enviarMensagem);

  if (botaoLimpar) {
    botaoLimpar.addEventListener("click", limparHistorico);
  }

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
      renderizarListaHistorico();

      if (historicoConversas.length === 0) {
        adicionarMensagemNaTela("nexora", mensagemInicial);
      } else {
        exibirHistorico();
        destacarUltimaConversa();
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
}