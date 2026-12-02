const nomeChatbot = "Nexora";

const mensagemInicial =
  "Olá! Sou a Nexora, sua assistente educacional. Como posso ajudar nos seus estudos?";

let historicoConversas = [];

let campoMensagem = null;
let botaoEnviar = null;
let areaMensagens = null;
let listaHistorico = null;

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
    adicionarMensagemNaTela("nexora", conversa.chatbot);
  });
}

function exibirConversa(indice) {
  if (!areaMensagens) {
    return;
  }

  const conversa = historicoConversas[indice];

  if (!conversa) {
    return;
  }

  areaMensagens.innerHTML = "";
  adicionarMensagemNaTela("usuario", conversa.usuario);
  adicionarMensagemNaTela("nexora", conversa.chatbot);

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

    item.addEventListener("click", function () {
      exibirConversa(indice);
    });

    listaHistorico.appendChild(item);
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
  adicionarMensagemNaTela("nexora", resposta);

  salvarHistorico();
  renderizarListaHistorico();
  destacarUltimaConversa();

  campoMensagem.value = "";
  campoMensagem.focus();
}

function configurarElementos() {
  campoMensagem = document.getElementById("mensagemUsuario");
  botaoEnviar = document.getElementById("btnEnviar");
  areaMensagens = document.getElementById("areaMensagens");
  listaHistorico = document.getElementById("listaHistorico");

  if (!campoMensagem || !botaoEnviar || !areaMensagens) {
    console.warn(
      "Não foi possível conectar a Nexora. Verifique os IDs do HTML.",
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