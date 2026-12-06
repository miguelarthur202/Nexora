# Nexora

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-7952B3?logo=bootstrap&logoColor=white)

> Projeto acadêmico: chatbot educacional para o estudo de Língua Portuguesa no ensino médio.

# 📑 Sumário

- [Introdução](#-introdução)
- [Equipe de desenvolvimento](#-equipe-de-desenvolvimento)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Fluxo e componentes da tela](#-fluxo-e-componentes-da-tela)
- [Posicionamento](#️-posicionamento)
- [Descrição da solução](#-descrição-da-solução)
- [Regras de negócio](#-regras-de-negócio)
- [Escopo](#-escopo)
- [Como executar](#️-como-executar)

# 📍 Introdução

O **Nexora** é um chatbot educacional desenvolvido para auxiliar estudantes do ensino médio no aprendizado de Língua Portuguesa. A plataforma permite que o estudante envie perguntas sobre os conteúdos da disciplina e receba respostas programadas, oferecendo uma forma simples e acessível de revisar assuntos e esclarecer dúvidas.

**Objetivo:** facilitar o acesso a conteúdos de Língua Portuguesa, incentivando o aprendizado e apoiando os estudantes em seus estudos.

**Público-alvo:** estudantes do ensino médio que desejam revisar conteúdos, esclarecer dúvidas e aprimorar seus conhecimentos em Língua Portuguesa.

**Conteúdos disponíveis:** a base de conhecimento reúne 297 assuntos, organizados nos seguintes eixos:

- Classes gramaticais, formação das palavras e morfologia
- Análise sintática e orações coordenadas e subordinadas
- Semântica e figuras de linguagem
- Ortografia, acentuação e pontuação
- Concordância, regência e crase
- Gêneros e tipos textuais
- Interpretação e produção textual
- Literatura brasileira e portuguesa (movimentos literários)

## 💻 Equipe de desenvolvimento

O Nexora foi desenvolvido por uma equipe de quatro integrantes:

- [miguelarthur202](https://github.com/miguelarthur202)
- [miguelitopereiraa-dev](https://github.com/miguelitopereiraa-dev)
- [Guilherme Cauã](https://github.com/gui-cauadev)
- [rayannemelo222](https://github.com/rayannemelo222)

# 📂 Estrutura do projeto

```text
Nexora/
│
├── CSS/
│   └── style.css      # Estilos personalizados da interface
│
├── JS/
│   ├── respostas.js   # Base de conhecimento e busca por assunto
│   └── script.js      # Lógica do chat, histórico e envio de mensagens
│
├── index.html         # Estrutura da página
└── README.md          # Documentação do projeto
```

# 📋 Fluxo e componentes da tela

## Fluxo de navegação

O Nexora é uma aplicação de tela única. O fluxo principal é:

1. O usuário abre o `index.html` e vê a mensagem de boas-vindas.
2. Digita uma pergunta no campo de mensagens e envia.
3. O sistema valida o texto e busca o assunto na base de conhecimento.
4. A resposta é exibida na conversa, e o par pergunta/resposta é salvo no histórico.
5. O usuário pode selecionar um item do histórico para voltar àquela pergunta ou limpar o histórico.

## Mapeamento de componentes da tela

| Componente | Função | Prioridade |
|---|---|---|
| Cabeçalho | Identifica o chatbot (nome e descrição). | Média |
| Histórico | Lista as perguntas anteriores e contém o botão **Limpar**. | Média |
| Área de mensagens | Exibe a conversa e atualiza de forma acessível a cada nova mensagem. | Alta |
| Campo de digitação e botão **Enviar** | Recebem e enviam a pergunta do usuário. | Alta |

## 🗺️ Posicionamento

O Nexora se posiciona como uma ferramenta de apoio aos estudos, voltada à revisão rápida de conteúdos de Língua Portuguesa. Ele não substitui o professor nem o material didático: oferece respostas objetivas, com exemplos, para tirar dúvidas pontuais do estudante.

## 💡 Descrição da solução

O sistema funciona inteiramente no navegador, com HTML, CSS e JavaScript puro para a lógica (o Bootstrap é usado apenas na interface). A cada pergunta:

1. O JavaScript valida o texto digitado.
2. A busca normaliza a pergunta (minúsculas, sem pontuação e sem acentos) e procura os termos cadastrados na base de conhecimento.
3. A resposta do assunto encontrado é exibida; se nada for encontrado, o chatbot avisa e sugere temas.
4. A pergunta e a resposta são gravadas no histórico.

Cada assunto da base é um objeto em `JS/respostas.js`:

```js
{
  assunto: "nome do assunto",
  palavras: ["termo 1", "termo 2"],
  resposta:
    "Texto da resposta que o chatbot vai exibir.",
},
```

Para incluir um novo assunto, escreva os termos em minúsculas e sem acento (o campo opcional `palavrasComAcento` serve para termos em que o acento muda o sentido). O `assunto` não pode se repetir, e um mesmo termo não deve aparecer em assuntos diferentes.

## 🔭 Escopo

**Incluído nesta versão:**

- Respostas programadas sobre conteúdos de Língua Portuguesa do ensino médio.
- Histórico de conversas salvo no navegador.
- Interface responsiva, de tela única.

**Fora do escopo:**

- Respostas geradas por inteligência artificial.
- Servidor, banco de dados ou login de usuários.
- Sincronização do histórico entre dispositivos.

**Possíveis evoluções:** sugestão de termos parecidos quando houver erro de digitação, botões com perguntas sugeridas e um modo de exercícios.

## ▶️ Como executar

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` no navegador. Não é necessário servidor, instalação nem chave de API.
3. Digite uma pergunta (por exemplo, "O que é crase?") e clique em **Enviar** ou pressione Enter.

> O Bootstrap e as fontes do Google são carregados pela internet, então é preciso estar conectado para ver o visual completo.