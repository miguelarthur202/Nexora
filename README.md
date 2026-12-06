# 🚀 Nexora — Chatbot Educacional

## 📖 Sobre o projeto

O **Nexora** é um chatbot educacional desenvolvido para auxiliar estudantes do ensino médio no aprendizado de Língua Portuguesa.

A plataforma permite que os estudantes enviem perguntas sobre conteúdos da disciplina e recebam respostas programadas, oferecendo uma maneira simples e acessível de revisar assuntos, esclarecer dúvidas e aprimorar seus conhecimentos.

## 🎯 Objetivo

Desenvolver uma ferramenta educacional que facilite o acesso a conteúdos de Língua Portuguesa, incentivando o aprendizado e auxiliando os estudantes em seus estudos.

## 👥 Público-alvo

Estudantes do ensino médio que desejam revisar conteúdos, esclarecer dúvidas e aprimorar seus conhecimentos em Língua Portuguesa.

## ⚙️ Funcionalidades

- **Perguntas e respostas:** permite que o usuário envie perguntas e receba respostas do chatbot.
- **Identificação de assuntos:** identifica palavras-chave para reconhecer o conteúdo solicitado, ignorando maiúsculas, pontuação e acentos.
- **Base de conhecimento:** disponibiliza 297 respostas programadas sobre diferentes conteúdos de Língua Portuguesa.
- **Histórico de conversas:** registra as perguntas e respostas anteriores. Ao clicar em um item, a conversa rola até aquela pergunta e a destaca.
- **Limpar histórico:** botão que apaga todas as conversas salvas, com confirmação.
- **Armazenamento local:** utiliza o LocalStorage para preservar o histórico no navegador (até 100 conversas).
- **Interface responsiva:** adapta a interface a diferentes tamanhos de tela.

## 📚 Assuntos disponíveis

- Classes gramaticais, formação das palavras e morfologia
- Análise sintática e orações coordenadas e subordinadas
- Semântica e figuras de linguagem
- Ortografia, acentuação e pontuação
- Concordância, regência e crase
- Gêneros e tipos textuais
- Interpretação e produção textual
- Literatura brasileira e portuguesa (movimentos literários)

**Exemplos de perguntas:**

- `O que é substantivo?`
- `Quando usar crase?`
- `Qual a diferença entre por quê e porquê?`
- `O que é uma oração subordinada?`
- `O que é romantismo?`

## 💻 Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização e aparência visual |
| JavaScript | Lógica e funcionamento do chatbot |
| Bootstrap 5.3.8 | Framework CSS utilizado na interface e responsividade |

O projeto utiliza **JavaScript puro (Vanilla JavaScript)** para desenvolver a lógica do chatbot, sem utilizar frameworks JavaScript como React, Vue ou Angular.

## 🏗️ Estrutura do projeto

```text
Nexora/
│
├── CSS/
│   └── style.css
│
├── JS/
│   ├── respostas.js
│   └── script.js
│
├── index.html
│
└── README.md
```

### Organização dos arquivos

- **index.html:** contém a estrutura principal da aplicação.
- **CSS/style.css:** responsável pela estilização personalizada.
- **JS/script.js:** contém a lógica principal do chatbot, envio de mensagens e gerenciamento do histórico.
- **JS/respostas.js:** contém a base de conhecimento, as respostas programadas e a busca por assunto.
- **README.md:** apresenta as informações e a documentação do projeto.

## 🧠 Funcionamento do chatbot

O funcionamento do Nexora acontece por meio de algumas etapas:

1. O usuário digita uma pergunta no campo de mensagens.
2. O JavaScript valida o texto digitado.
3. A busca procura palavras-chave na pergunta, aceitando apenas palavras inteiras (por exemplo, "conto" não é encontrado dentro de "encontro") e plurais simples.
4. Se mais de um termo for encontrado, vale o mais específico, ou seja, o mais longo.
5. A resposta correspondente é apresentada na conversa.
6. A pergunta e a resposta são armazenadas no histórico.

**Atenção aos acentos:** a busca ignora acentos na maioria dos casos, mas respeita os de "por quê" e "porquê", que têm significados diferentes.

Se nenhum assunto for encontrado, o chatbot avisa e sugere temas como gramática, análise sintática, ortografia, interpretação de texto e literatura.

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

- Escreva os termos em **minúsculas e sem acento** (exceto no campo opcional `palavrasComAcento`, usado quando o acento muda o sentido).
- O `assunto` não pode se repetir, e um mesmo termo não deve aparecer em assuntos diferentes.

## 📱 Interface e responsividade

O Nexora utiliza o Bootstrap 5.3.8 para auxiliar na construção de uma interface organizada e responsiva.

O framework disponibiliza componentes e classes que facilitam a organização dos elementos visuais e a adaptação da aplicação a diferentes dispositivos.

## ▶️ Como executar o projeto

1. Faça o download ou clone do repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo `index.html` no navegador.
4. Digite uma pergunta no campo de mensagens.
5. Clique em **Enviar** ou pressione Enter para receber uma resposta.

> O Bootstrap e as fontes do Google são carregados pela internet, então é preciso estar conectado para ver o visual completo.

## 👨‍💻 Equipe de desenvolvimento

O Nexora foi desenvolvido por uma equipe de quatro integrantes:

- [miguelarthur202](https://github.com/miguelarthur202)
- [miguelitopereiraa-dev](https://github.com/miguelitopereiraa-dev)
- [Guilherme Cauã](https://github.com/gui-cauadev)
- [rayannemelo222](https://github.com/rayannemelo222)

## 📌 Status do projeto

Projeto acadêmico desenvolvido para fins educacionais.

## 📄 Licença

Projeto desenvolvido para fins acadêmicos e educacionais.