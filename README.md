<div align="center">

# 🚀 Nexora

**Chatbot educacional para o aprendizado de Língua Portuguesa no ensino médio**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-7952B3?style=flat&logo=bootstrap&logoColor=white)
![Status](https://img.shields.io/badge/status-projeto%20acad%C3%AAmico-blue?style=flat)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green?style=flat)

</div>

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Demonstração](#-demonstração)
- [Funcionalidades](#️-funcionalidades)
- [Assuntos disponíveis](#-assuntos-disponíveis)
- [Tecnologias](#-tecnologias)
- [Como executar](#️-como-executar)
- [Como o chatbot funciona](#-como-o-chatbot-funciona)
- [Como adicionar um novo assunto](#-como-adicionar-um-novo-assunto)
- [Estrutura do projeto](#️-estrutura-do-projeto)
- [Limitações conhecidas](#️-limitações-conhecidas)
- [Equipe](#-equipe)
- [Licença](#-licença)

---

## 📖 Sobre o projeto

O **Nexora** é um chatbot educacional que ajuda estudantes do ensino médio a revisar conteúdos e esclarecer dúvidas de Língua Portuguesa. O estudante digita uma pergunta e recebe uma resposta programada, de forma simples, rápida e acessível.

| | |
|---|---|
| **Objetivo** | Facilitar o acesso a conteúdos de Língua Portuguesa e incentivar o estudo autônomo. |
| **Público-alvo** | Estudantes do ensino médio que querem revisar conteúdos e aprimorar seus conhecimentos. |
| **Natureza** | Projeto acadêmico, desenvolvido para fins educacionais. |

---

## 🎬 Demonstração

<!-- Adicione aqui um print ou GIF da interface, por exemplo:
![Demonstração do Nexora](docs/demo.gif)
-->

**Exemplos de perguntas:**

```text
O que é substantivo?
Quando usar crase?
Qual a diferença entre por quê e porquê?
O que é uma oração subordinada?
O que é romantismo?
```

---

## ⚙️ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| **Perguntas e respostas** | O usuário envia perguntas e recebe respostas do chatbot. |
| **Identificação de assuntos** | Reconhece palavras-chave na pergunta, ignorando maiúsculas, pontuação e acentos. |
| **Base de conhecimento** | 297 respostas programadas sobre diferentes conteúdos de Língua Portuguesa. |
| **Histórico de conversas** | Registra perguntas e respostas anteriores. Ao clicar em um item, a conversa rola até a pergunta e a destaca. |
| **Limpar histórico** | Apaga todas as conversas salvas, com confirmação. |
| **Armazenamento local** | Usa o `LocalStorage` para manter o histórico no navegador (até 100 conversas). |
| **Interface responsiva** | Adapta-se a diferentes tamanhos de tela. |

---

## 📚 Assuntos disponíveis

- Classes gramaticais, formação das palavras e morfologia
- Análise sintática e orações coordenadas e subordinadas
- Semântica e figuras de linguagem
- Ortografia, acentuação e pontuação
- Concordância, regência e crase
- Gêneros e tipos textuais
- Interpretação e produção textual
- Literatura brasileira e portuguesa (movimentos literários)

---

## 💻 Tecnologias

| Tecnologia | Finalidade |
|---|---|
| **HTML5** | Estrutura da aplicação |
| **CSS3** | Estilização e aparência visual |
| **JavaScript (Vanilla)** | Lógica e funcionamento do chatbot |
| **Bootstrap 5.3.8** | Componentes de interface e responsividade |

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

Em seguida, abra o arquivo `index.html` no navegador (ou use a extensão *Live Server* no Visual Studio Code), digite uma pergunta e clique em **Enviar** ou pressione **Enter**.

---

## 🧠 Como o chatbot funciona

1. O usuário digita uma pergunta no campo de mensagens.
2. O JavaScript valida o texto digitado.
3. A busca procura palavras-chave na pergunta, aceitando apenas **palavras inteiras** (por exemplo, "conto" não é encontrado dentro de "encontro") e **plurais simples**.
4. Se mais de um termo for encontrado, vale o **mais específico**, ou seja, o mais longo.
5. A resposta correspondente é exibida na conversa.
6. A pergunta e a resposta são salvas no histórico.

> **Atenção aos acentos:** a busca ignora acentos na maioria dos casos, mas respeita os de "por quê" e "porquê", que têm significados diferentes.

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

**Regras:**

- Escreva os termos em **minúsculas e sem acento**. A exceção é o campo opcional `palavrasComAcento`, usado quando o acento muda o sentido.
- O `assunto` **não pode se repetir**.
- Um mesmo termo **não deve aparecer** em assuntos diferentes.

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
└── README.md            # Documentação do projeto
```

---

## ⚠️ Limitações conhecidas

- O chatbot responde apenas aos assuntos presentes na base de conhecimento. Perguntas fora dela recebem uma mensagem padrão com sugestões de temas.
- O histórico fica salvo no navegador (`LocalStorage`) e não é compartilhado entre dispositivos.
- É preciso estar online para carregar o Bootstrap e as fontes do Google.

---

## 👨‍💻 Equipe

O Nexora foi desenvolvido por uma equipe de quatro integrantes:

| Integrante | GitHub |
|---|---|
| miguelarthur202 | [@miguelarthur202](https://github.com/miguelarthur202) |
| miguelitopereiraa-dev | [@miguelitopereiraa-dev](https://github.com/miguelitopereiraa-dev) |
| Guilherme Cauã | [@gui-cauadev](https://github.com/gui-cauadev) |
| rayannemelo222 | [@rayannemelo222](https://github.com/rayannemelo222) |

---

## 📄 Licença

Este projeto está licenciado sob a **Licença MIT**. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.

Projeto desenvolvido para fins acadêmicos e educacionais.