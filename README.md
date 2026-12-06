<div align="center">

# 🚀 Nexora

### Chatbot educacional para o aprendizado de Língua Portuguesa

Tire dúvidas de gramática, ortografia, literatura e interpretação de texto com respostas rápidas, direto no navegador.

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-2ea44f?style=flat-square)
![Status](https://img.shields.io/badge/status-projeto%20acad%C3%AAmico-1f6feb?style=flat-square)
![Respostas](https://img.shields.io/badge/respostas-297-orange?style=flat-square)

</div>

---

## 📑 Sumário

- [📖 Sobre o projeto](#-sobre-o-projeto)
- [🎬 Demonstração](#-demonstração)
- [✨ Funcionalidades](#-funcionalidades)
- [📚 Assuntos disponíveis](#-assuntos-disponíveis)
- [💻 Tecnologias](#-tecnologias)
- [▶️ Como executar](#️-como-executar)
- [🧠 Como o chatbot funciona](#-como-o-chatbot-funciona)
- [➕ Como adicionar um novo assunto](#-como-adicionar-um-novo-assunto)
- [🏗️ Estrutura do projeto](#️-estrutura-do-projeto)
- [⚠️ Limitações conhecidas](#️-limitações-conhecidas)
- [👨‍💻 Equipe](#-equipe)
- [📄 Licença](#-licença)

---

## 📖 Sobre o projeto

O **Nexora** ajuda estudantes do ensino médio a revisar conteúdos e esclarecer dúvidas de Língua Portuguesa. O estudante digita uma pergunta e recebe uma resposta programada, de forma simples, rápida e acessível.

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>🎯 Objetivo</h4>
      Facilitar o acesso a conteúdos de Língua Portuguesa e incentivar o estudo autônomo.
    </td>
    <td width="50%" valign="top">
      <h4>👥 Público-alvo</h4>
      Estudantes do ensino médio que querem revisar conteúdos e aprimorar seus conhecimentos.
    </td>
  </tr>
</table>

---

## 🎬 Demonstração

<!-- Adicione aqui um print ou GIF da interface, por exemplo:
<p align="center">
  <img src="docs/demo.gif" alt="Demonstração do Nexora" width="700">
</p>
-->

**Experimente perguntar:**

```text
O que é substantivo?
Quando usar crase?
Qual a diferença entre por quê e porquê?
O que é uma oração subordinada?
O que é romantismo?
```

---

## ✨ Funcionalidades

- 💬 **Perguntas e respostas:** envie perguntas e receba respostas de uma base com 297 respostas programadas sobre Língua Portuguesa.
- 🔎 **Busca por palavras-chave:** reconhece o assunto da pergunta, ignorando maiúsculas, pontuação e acentos.
- 🕘 **Histórico de conversas:** guarda até 100 conversas no navegador (`LocalStorage`). Ao clicar em um item, a conversa rola até a pergunta e a destaca. Um botão apaga tudo, com confirmação.
- 📱 **Interface responsiva:** adapta-se a diferentes tamanhos de tela.

---

## 📚 Assuntos disponíveis

<table>
  <tr>
    <td valign="top">

**📝 Gramática**
- Classes gramaticais, formação das palavras e morfologia
- Análise sintática e orações coordenadas e subordinadas
- Concordância, regência e crase

    </td>
    <td valign="top">

**✍️ Língua e escrita**
- Ortografia, acentuação e pontuação
- Semântica e figuras de linguagem
- Gêneros e tipos textuais

    </td>
    <td valign="top">

**📖 Texto e literatura**
- Interpretação e produção textual
- Literatura brasileira e portuguesa (movimentos literários)

    </td>
  </tr>
</table>

---

## 💻 Tecnologias

| Tecnologia | Finalidade |
|---|---|
| **HTML5** | Estrutura da aplicação |
| **CSS3** | Estilização e aparência visual |
| **JavaScript (Vanilla)** | Lógica e funcionamento do chatbot |
| **Bootstrap 5.3.8** | Componentes de interface e responsividade |

> [!NOTE]
> O projeto usa JavaScript puro, sem frameworks como React, Vue ou Angular.

---

## ▶️ Como executar

**Pré-requisitos:** um navegador atualizado e conexão com a internet (o Bootstrap e as fontes do Google são carregados por CDN).

```bash
# 1. Clone o repositório
git clone https://github.com/miguelarthur202/Nexora.git

# 2. Entre na pasta do projeto
cd Nexora
```

Depois, abra o arquivo `index.html` no navegador (ou use a extensão *Live Server* no Visual Studio Code), digite uma pergunta e clique em **Enviar** ou pressione **Enter**.

---

## 🧠 Como o chatbot funciona

```mermaid
flowchart LR
    A[Usuário digita<br>a pergunta] --> B[Validação<br>do texto]
    B --> C[Busca por<br>palavras-chave]
    C --> D{Assunto<br>encontrado?}
    D -- Sim --> E[Exibe a<br>resposta]
    D -- Não --> F[Avisa e sugere<br>temas]
    E --> G[Salva no<br>histórico]
    F --> G
```

**Regras da busca:**

- Aceita apenas **palavras inteiras**. Por exemplo, "conto" não é encontrado dentro de "encontro".
- Aceita **plurais simples**.
- Se mais de um termo for encontrado, vale o **mais específico**, ou seja, o mais longo.

> [!IMPORTANT]
> A busca ignora acentos na maioria dos casos, mas respeita os de "por quê" e "porquê", que têm significados diferentes.

Se nenhum assunto for encontrado, o chatbot avisa e sugere temas como gramática, análise sintática, ortografia, interpretação de texto e literatura.

---

## ➕ Como adicionar um novo assunto

Cada assunto é um objeto na lista de `JS/respostas.js`:

```js
{
  assunto: "nome do assunto",
  palavras: ["termo 1", "termo 2"],
  resposta:
    "Texto da resposta que o chatbot vai exibir.",
},
```

> [!TIP]
> Escreva os termos em **minúsculas e sem acento**. A exceção é o campo opcional `palavrasComAcento`, usado quando o acento muda o sentido.

> [!WARNING]
> O `assunto` **não pode se repetir**, e um mesmo termo **não deve aparecer** em assuntos diferentes.

---

## 🏗️ Estrutura do projeto

```text
Nexora/
├── CSS/
│   └── style.css        # Estilização personalizada
├── JS/
│   ├── respostas.js     # Base de conhecimento e busca por assunto
│   └── script.js        # Lógica do chatbot, mensagens e histórico
├── index.html           # Estrutura principal da aplicação
├── LICENSE              # Licença MIT
└── README.md            # Documentação do projeto
```

---

## ⚠️ Limitações conhecidas

- O chatbot responde apenas aos assuntos da base de conhecimento. Perguntas fora dela recebem uma mensagem padrão com sugestões de temas.
- O histórico fica salvo no navegador (`LocalStorage`) e não é compartilhado entre dispositivos.
- É preciso estar online para carregar o Bootstrap e as fontes do Google.

---

## 👨‍💻 Equipe

O Nexora foi desenvolvido por uma equipe de quatro integrantes.

<table>
  <tr>
    <td align="center" width="25%">
      <a href="https://github.com/miguelarthur202">
        <img src="https://github.com/miguelarthur202.png" width="90" alt="Miguel Arthur"><br>
        <b>Miguel Arthur</b>
      </a>
    </td>
    <td align="center" width="25%">
      <a href="https://github.com/miguelitopereiraa-dev">
        <img src="https://github.com/miguelitopereiraa-dev.png" width="90" alt="Miguel Pereira"><br>
        <b>Miguel Pereira</b>
      </a>
    </td>
    <td align="center" width="25%">
      <a href="https://github.com/rayannemelo222">
        <img src="https://github.com/rayannemelo222.png" width="90" alt="Rayanne Melo"><br>
        <b>Rayanne Melo</b>
      </a>
    </td>
    <td align="center" width="25%">
      <a href="https://github.com/gui-cauadev">
        <img src="https://github.com/gui-cauadev.png" width="90" alt="Guilherme Cauã"><br>
        <b>Guilherme Cauã</b>
      </a>
    </td>
  </tr>
</table>

---

## 📄 Licença

Este projeto está licenciado sob a **Licença MIT**. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.

Projeto desenvolvido para fins acadêmicos e educacionais.