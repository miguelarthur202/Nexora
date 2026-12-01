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
}
