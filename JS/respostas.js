const baseConhecimento = [
  // 1–25: CLASSES GRAMATICAIS

  {
    assunto: "substantivo",
    palavras: ["substantivo", "substantivos"],
    resposta:
      "Substantivo é a classe gramatical que nomeia seres, objetos, lugares, sentimentos e ideias. Exemplos: casa, cachorro, Recife e felicidade.",
  },
  {
    assunto: "substantivoProprio",
    palavras: ["substantivo proprio", "nome proprio"],
    resposta:
      "Substantivo próprio identifica um ser específico. É escrito com inicial maiúscula. Exemplos: Brasil, Miguel e Recife.",
  },
  {
    assunto: "substantivoComum",
    palavras: ["substantivo comum"],
    resposta:
      "Substantivo comum nomeia seres de maneira geral. Exemplos: cidade, menino, escola e cachorro.",
  },
  {
    assunto: "substantivoConcreto",
    palavras: ["substantivo concreto"],
    resposta:
      "Substantivo concreto nomeia seres considerados existentes por si mesmos, reais ou imaginários. Exemplos: cadeira, fada e dragão.",
  },
  {
    assunto: "substantivoAbstrato",
    palavras: ["substantivo abstrato"],
    resposta:
      "Substantivo abstrato nomeia sentimentos, qualidades, estados e ações. Exemplos: amor, tristeza, beleza e corrida.",
  },
  {
    assunto: "substantivoColetivo",
    palavras: ["substantivo coletivo"],
    resposta:
      "Substantivo coletivo indica um conjunto de seres da mesma espécie. Exemplos: cardume (peixes), alcateia (lobos) e enxame (abelhas).",
  },
  {
    assunto: "substantivoSimples",
    palavras: ["substantivo simples"],
    resposta:
      "Substantivo simples possui apenas um radical. Exemplos: pedra, flor, casa e chuva.",
  },
  {
    assunto: "substantivoComposto",
    palavras: ["substantivo composto"],
    resposta:
      "Substantivo composto apresenta mais de um radical. Exemplos: guarda-chuva, passatempo e beija-flor.",
  },
  {
    assunto: "substantivoPrimitivo",
    palavras: ["substantivo primitivo"],
    resposta:
      "Substantivo primitivo não deriva de outra palavra da língua. Exemplos: pedra, flor e livro.",
  },
  {
    assunto: "substantivoDerivado",
    palavras: ["substantivo derivado"],
    resposta:
      "Substantivo derivado é formado a partir de outra palavra. Exemplos: pedreiro (pedra), florista (flor) e livraria (livro).",
  },
  {
    assunto: "verbo",
    palavras: ["verbo", "verbos"],
    resposta:
      "Verbo indica ação, estado, mudança de estado ou fenômeno da natureza. Exemplos: correr, estudar, permanecer e chover.",
  },
  {
    assunto: "verboRegular",
    palavras: ["verbo regular", "verbos regulares"],
    resposta:
      "Verbo regular mantém seu radical e segue o modelo de conjugação. Exemplo: cantar, canto, cantava e cantarei.",
  },
  {
    assunto: "verboIrregular",
    palavras: ["verbo irregular", "verbos irregulares"],
    resposta:
      "Verbo irregular apresenta alterações no radical ou nas terminações durante a conjugação. Exemplos: fazer, dizer e trazer.",
  },
  {
    assunto: "verboDefectivo",
    palavras: ["verbo defectivo"],
    resposta:
      "Verbo defectivo é aquele que não apresenta todas as formas de conjugação. Um exemplo tradicional é abolir, que não costuma ser usado em todas as pessoas do presente do indicativo.",
  },
  {
    assunto: "verboAbundante",
    palavras: ["verbo abundante"],
    resposta:
      "Verbo abundante apresenta mais de uma forma de particípio. Exemplos tradicionais: aceitado e aceito; entregado e entregue.",
  },
  {
    assunto: "verboLigacao",
    palavras: ["verbo de ligacao", "verbos de ligacao", "verbo ligacao"],
    resposta:
      "Verbo de ligação conecta o sujeito a uma característica ou estado. Exemplos: ser, estar, parecer, permanecer e ficar. Em 'Ela está feliz', está é verbo de ligação.",
  },
  {
    assunto: "adjetivo",
    palavras: ["adjetivo", "adjetivos"],
    resposta:
      "Adjetivo caracteriza ou atribui uma qualidade ao substantivo. Exemplos: inteligente, bonito, alto e feliz.",
  },
  {
    assunto: "adjetivoPatriotico",
    palavras: [
      "adjetivo patrio",
      "adjetivo patriotico",
      "adjetivo gentílico",
      "gentilico",
    ],
    resposta:
      "Adjetivo pátrio ou gentílico indica a origem de alguém ou algo. Exemplos: brasileiro, pernambucano, francês e japonês.",
  },
  {
    assunto: "adjetivoSimples",
    palavras: ["adjetivo simples"],
    resposta:
      "Adjetivo simples apresenta apenas um radical. Exemplos: azul, feliz, bonito e triste.",
  },
  {
    assunto: "adjetivoComposto",
    palavras: ["adjetivo composto"],
    resposta:
      "Adjetivo composto é formado por mais de um elemento. Exemplos: azul-marinho, socioeconômico e político-social.",
  },
  {
    assunto: "pronome",
    palavras: ["pronome", "pronomes"],
    resposta:
      "Pronome acompanha ou substitui um substantivo. Exemplos: eu, você, ele, meu, nosso e aquele.",
  },
  {
    assunto: "pronomePessoal",
    palavras: ["pronome pessoal", "pronomes pessoais"],
    resposta:
      "Pronome pessoal indica as pessoas do discurso. Exemplos: eu, tu, ele, nós, vós e eles.",
  },
  {
    assunto: "pronomePossessivo",
    palavras: ["pronome possessivo", "pronomes possessivos"],
    resposta:
      "Pronome possessivo indica posse ou relação de pertencimento. Exemplos: meu, minha, seu, sua, nosso e nossas.",
  },
  {
    assunto: "pronomeDemonstrativo",
    palavras: ["pronome demonstrativo", "pronomes demonstrativos"],
    resposta:
      "Pronome demonstrativo situa algo em relação às pessoas do discurso. Exemplos: este, esse, aquele, isto, isso e aquilo.",
  },
  {
    assunto: "pronomeIndefinido",
    palavras: ["pronome indefinido", "pronomes indefinidos"],
    resposta:
      "Pronome indefinido refere-se a pessoas ou coisas de maneira vaga. Exemplos: alguém, ninguém, tudo, nada e alguns.",
  },

  // 26–40: OUTRAS CLASSES GRAMATICAIS

  {
    assunto: "pronomeRelativo",
    palavras: ["pronome relativo", "pronomes relativos"],
    resposta:
      "Pronome relativo retoma um termo mencionado anteriormente e conecta orações. Exemplos: que, quem, cujo, onde e o qual.",
  },
  {
    assunto: "pronomeInterrogativo",
    palavras: ["pronome interrogativo"],
    resposta:
      "Pronome interrogativo é usado em perguntas diretas ou indiretas. Exemplos: quem, qual, quanto e que.",
  },
  {
    assunto: "pronomeReflexivo",
    palavras: ["pronome reflexivo"],
    resposta:
      "Pronome reflexivo indica que a ação verbal recai sobre o próprio sujeito. Exemplo: 'Ela se penteou'.",
  },
  {
    assunto: "adverbio",
    palavras: ["adverbio", "adverbios"],
    resposta:
      "Advérbio modifica um verbo, um adjetivo ou outro advérbio. Exemplos: ontem, rapidamente, muito e aqui.",
  },
  {
    assunto: "adverbioTempo",
    palavras: ["adverbio de tempo"],
    resposta:
      "Advérbio de tempo indica quando algo acontece. Exemplos: hoje, ontem, amanhã, cedo e tarde.",
  },
  {
    assunto: "adverbioLugar",
    palavras: ["adverbio de lugar"],
    resposta:
      "Advérbio de lugar indica onde algo acontece. Exemplos: aqui, ali, lá, perto e longe.",
  },
  {
    assunto: "adverbioModo",
    palavras: ["adverbio de modo"],
    resposta:
      "Advérbio de modo indica como uma ação acontece. Exemplos: bem, mal, rapidamente e cuidadosamente.",
  },
  {
    assunto: "adverbioIntensidade",
    palavras: ["adverbio de intensidade"],
    resposta:
      "Advérbio de intensidade expressa o grau ou a intensidade de algo. Exemplos: muito, pouco, bastante e extremamente.",
  },
  {
    assunto: "adverbioNegacao",
    palavras: ["adverbio de negacao"],
    resposta:
      "Advérbio de negação expressa uma ideia negativa. Exemplos: não, nunca e jamais.",
  },
  {
    assunto: "adverbioDuvida",
    palavras: ["adverbio de duvida"],
    resposta:
      "Advérbio de dúvida expressa incerteza ou possibilidade. Exemplos: talvez, provavelmente e possivelmente.",
  },
  {
    assunto: "preposicao",
    palavras: ["preposicao", "preposicoes"],
    resposta:
      "Preposição estabelece uma relação entre dois termos. Exemplos: de, em, com, para, por e sobre.",
  },
  {
    assunto: "preposicaoEssencial",
    palavras: ["preposicao essencial"],
    resposta:
      "Preposição essencial é uma palavra que funciona originalmente como preposição. Exemplos: a, ante, após, até, com, contra, de, desde, em, entre, para, perante, por, sem, sob, sobre e trás.",
  },
  {
    assunto: "preposicaoAcidental",
    palavras: ["preposicao acidental"],
    resposta:
      "Preposição acidental é uma palavra de outra classe gramatical que pode funcionar como preposição. Exemplos: conforme, durante, exceto e mediante.",
  },
  {
    assunto: "conjuncao",
    palavras: ["conjuncao", "conjuncoes"],
    resposta:
      "Conjunção conecta orações ou termos semelhantes. Exemplos: e, mas, porque, embora e portanto.",
  },
  {
    assunto: "artigo",
    palavras: ["artigo", "artigos"],
    resposta:
      "Artigo acompanha o substantivo, definindo ou indefinindo seu sentido. Exemplos: o, a, os, as, um, uma, uns e umas.",
  },

  // 41–55: NUMERAIS E FLEXÕES

  {
    assunto: "numeral",
    palavras: ["numeral", "numerais"],
    resposta:
      "Numeral indica quantidade, ordem, multiplicação ou divisão. Exemplos: dois, primeiro, dobro e metade.",
  },
  {
    assunto: "numeralCardinal",
    palavras: ["numeral cardinal"],
    resposta:
      "Numeral cardinal indica uma quantidade exata. Exemplos: um, dois, dez, cem e mil.",
  },
  {
    assunto: "numeralOrdinal",
    palavras: ["numeral ordinal"],
    resposta:
      "Numeral ordinal indica posição ou ordem. Exemplos: primeiro, segundo, terceiro e décimo.",
  },
  {
    assunto: "numeralMultiplicativo",
    palavras: ["numeral multiplicativo"],
    resposta:
      "Numeral multiplicativo indica quantas vezes uma quantidade foi multiplicada. Exemplos: dobro, triplo e quádruplo.",
  },
  {
    assunto: "numeralFracionario",
    palavras: ["numeral fracionario"],
    resposta:
      "Numeral fracionário indica uma parte de um todo. Exemplos: meio, terço, quarto e décimo.",
  },
  {
    assunto: "interjeicao",
    palavras: ["interjeicao", "interjeicoes"],
    resposta:
      "Interjeição expressa emoções, sensações ou reações. Exemplos: nossa!, ufa!, ai!, oba! e socorro!",
  },
  {
    assunto: "flexaoGenero",
    palavras: ["flexao de genero", "genero gramatical"],
    resposta:
      "Flexão de gênero indica se uma palavra está no masculino ou no feminino. Exemplos: menino e menina; professor e professora.",
  },
  {
    assunto: "flexaoNumero",
    palavras: ["flexao de numero", "singular e plural"],
    resposta:
      "Flexão de número indica se uma palavra está no singular ou no plural. Exemplos: livro e livros; animal e animais.",
  },
  {
    assunto: "flexaoGrau",
    palavras: ["flexao de grau", "grau das palavras"],
    resposta:
      "Flexão de grau expressa aumento ou diminuição de intensidade ou tamanho. Exemplos: casa, casarão e casinha.",
  },
  {
    assunto: "grauComparativo",
    palavras: ["grau comparativo", "comparativo do adjetivo"],
    resposta:
      "O grau comparativo estabelece uma comparação entre seres ou características. Pode ser de igualdade, superioridade ou inferioridade. Exemplo: 'Ana é mais alta que Pedro'.",
  },
  {
    assunto: "grauSuperlativo",
    palavras: ["grau superlativo", "superlativo do adjetivo"],
    resposta:
      "O grau superlativo intensifica uma característica. Exemplo: 'muito bonito' (superlativo absoluto analítico) e 'belíssimo' (superlativo absoluto sintético).",
  },
  {
    assunto: "pluralComposto",
    palavras: ["plural de palavras compostas", "plural composto"],
    resposta:
      "O plural de palavras compostas depende da estrutura e das classes gramaticais que as formam. Exemplos: guarda-chuvas, couves-flores e beija-flores.",
  },
  {
    assunto: "generoEpiceno",
    palavras: ["substantivo epiceno", "epiceno"],
    resposta:
      "Substantivo epiceno designa animais usando uma única forma gramatical para os dois sexos. Exemplos: a cobra macho e a cobra fêmea.",
  },
  {
    assunto: "generoSobrecomum",
    palavras: ["substantivo sobrecomum", "sobrecomum"],
    resposta:
      "Substantivo sobrecomum possui um único gênero gramatical para designar pessoas de ambos os sexos. Exemplos: a criança e a vítima.",
  },
  {
    assunto: "generoComumDois",
    palavras: ["comum de dois generos", "comum de dois"],
    resposta:
      "Substantivo comum de dois gêneros apresenta a mesma forma para masculino e feminino, diferenciados pelo artigo. Exemplos: o estudante e a estudante.",
  },

  // 56–75: FORMAÇÃO DAS PALAVRAS

  {
    assunto: "estruturaPalavras",
    palavras: ["estrutura das palavras", "estrutura palavra"],
    resposta:
      "As palavras podem apresentar elementos como radical, prefixo, sufixo, desinência e vogal temática. Esses elementos ajudam a formar e modificar palavras.",
  },
  {
    assunto: "radical",
    palavras: ["radical da palavra", "radical"],
    resposta:
      "Radical é a parte principal da palavra, responsável por seu significado básico. Exemplos: em pedra, pedreiro e pedregulho, o radical é pedr-.",
  },
  {
    assunto: "prefixo",
    palavras: ["prefixo", "prefixos"],
    resposta:
      "Prefixo é um elemento colocado antes do radical para modificar o significado da palavra. Exemplos: infeliz, reler e desleal.",
  },
  {
    assunto: "sufixo",
    palavras: ["sufixo", "sufixos"],
    resposta:
      "Sufixo é um elemento colocado depois do radical para formar novas palavras ou modificar sua classe gramatical. Exemplos: felizmente, beleza e pedreiro.",
  },
  {
    assunto: "desinencia",
    palavras: ["desinencia", "desinencias"],
    resposta:
      "Desinência é um elemento que aparece no final da palavra para indicar flexões gramaticais, como gênero, número, pessoa, tempo e modo.",
  },
  {
    assunto: "vogalTematica",
    palavras: ["vogal tematica"],
    resposta:
      "Vogal temática é a vogal que se junta ao radical para formar o tema verbal. Nos verbos, são exemplos as vogais A, E e I: cantar, vender e partir.",
  },
  {
    assunto: "temaVerbal",
    palavras: ["tema verbal", "tema do verbo"],
    resposta:
      "Tema verbal é formado pelo radical acrescido da vogal temática. Em cantar, por exemplo, o tema é canta-.",
  },
  {
    assunto: "afixos",
    palavras: ["afixo", "afixos"],
    resposta:
      "Afixos são elementos adicionados ao radical para formar palavras. Os principais são os prefixos, colocados antes, e os sufixos, colocados depois.",
  },
  {
    assunto: "derivacaoPrefixal",
    palavras: ["derivacao prefixal", "prefixacao"],
    resposta:
      "Derivação prefixal forma palavras pelo acréscimo de um prefixo. Exemplo: feliz origina infeliz com o prefixo in-.",
  },
  {
    assunto: "derivacaoSufixal",
    palavras: ["derivacao sufixal", "sufixacao"],
    resposta:
      "Derivação sufixal forma palavras pelo acréscimo de um sufixo. Exemplo: feliz origina felicidade com o sufixo -idade.",
  },
  {
    assunto: "derivacaoPrefixalSufixal",
    palavras: ["derivacao prefixal e sufixal"],
    resposta:
      "Derivação prefixal e sufixal acrescenta prefixo e sufixo à palavra, que podem ser retirados independentemente. Exemplo: infelizmente.",
  },
  {
    assunto: "derivacaoParassintetica",
    palavras: ["derivacao parassintetica", "parassintese"],
    resposta:
      "Derivação parassintética acrescenta prefixo e sufixo simultaneamente, de modo que a retirada de qualquer um deles impede a formação da palavra. Exemplo: amanhecer.",
  },
  {
    assunto: "derivacaoRegressiva",
    palavras: ["derivacao regressiva"],
    resposta:
      "Derivação regressiva forma uma palavra por redução de outra. Exemplo: combater origina combate; pescar origina pesca.",
  },
  {
    assunto: "derivacaoImpropria",
    palavras: ["derivacao impropria"],
    resposta:
      "Derivação imprópria ocorre quando uma palavra muda de classe gramatical sem alteração de sua forma. Exemplo: 'O jantar estava ótimo', em que jantar funciona como substantivo.",
  },
  {
    assunto: "composicao",
    palavras: ["composicao de palavras", "composicao"],
    resposta:
      "Composição é o processo de formação de palavras pela união de dois ou mais radicais. Exemplos: passatempo e planalto.",
  },
  {
    assunto: "composicaoJustaposicao",
    palavras: ["justaposicao", "composicao por justaposicao"],
    resposta:
      "Justaposição une palavras sem perda significativa de sons ou letras. Exemplos: guarda-chuva, passatempo e girassol.",
  },
  {
    assunto: "composicaoAglutinacao",
    palavras: ["aglutinacao", "composicao por aglutinacao"],
    resposta:
      "Aglutinação une palavras com alteração ou perda de sons. Exemplos: planalto (plano + alto) e aguardente (água + ardente).",
  },
  {
    assunto: "hibridismo",
    palavras: ["hibridismo", "palavra hibrida"],
    resposta:
      "Hibridismo ocorre quando uma palavra é formada por elementos de idiomas diferentes. Exemplos: televisão e automóvel.",
  },
  {
    assunto: "abreviacao",
    palavras: ["abreviacao vocabular", "abreviacao"],
    resposta:
      "Abreviação vocabular é a redução de uma palavra sem perder seu sentido principal. Exemplos: foto (fotografia), moto (motocicleta) e cinema (cinematógrafo).",
  },
  {
    assunto: "sigla",
    palavras: ["sigla", "siglas"],
    resposta:
      "Sigla é formada pelas letras iniciais de uma expressão. Exemplos: ONU (Organização das Nações Unidas) e CPF (Cadastro de Pessoas Físicas).",
  },

  // 76–101: OUTROS PROCESSOS E MORFOLOGIA

  {
    assunto: "acronimo",
    palavras: ["acronimo", "acronimos"],
    resposta:
      "Acrônimo é uma sigla pronunciada como uma palavra ou uma palavra formada por partes de outras. Exemplos: Unesco e radar.",
  },
  {
    assunto: "onomatopeia",
    palavras: ["onomatopeia", "onomatopeias"],
    resposta:
      "Onomatopeia é a representação de sons por meio de palavras. Exemplos: tic-tac, miau, au-au e bum.",
  },
  {
    assunto: "neologismo",
    palavras: ["neologismo", "neologismos", "palavra nova"],
    resposta:
      "Neologismo é a criação de uma palavra ou de um novo significado para uma palavra existente. Pode surgir de novas tecnologias, costumes e transformações sociais.",
  },
  {
    assunto: "estrangeirismo",
    palavras: ["estrangeirismo", "estrangeirismos"],
    resposta:
      "Estrangeirismo é o uso de palavras provenientes de outros idiomas. Exemplos: shopping, delivery e feedback.",
  },
  {
    assunto: "emprestimoLinguistico",
    palavras: ["emprestimo linguistico"],
    resposta:
      "Empréstimo linguístico ocorre quando uma língua incorpora palavras ou expressões de outra. Exemplos no português incluem futebol, abajur e menu.",
  },
  {
    assunto: "composicaoHibrida",
    palavras: ["composicao hibrida"],
    resposta:
      "Composição híbrida é a formação de uma palavra pela união de elementos de origens linguísticas diferentes. É um tipo de formação relacionado ao hibridismo.",
  },
  {
    assunto: "morfologia",
    palavras: ["morfologia"],
    resposta:
      "Morfologia é a área da gramática que estuda a estrutura, a formação, a classificação e as flexões das palavras.",
  },
  {
    assunto: "classeGramatical",
    palavras: ["classe gramatical", "classes gramaticais"],
    resposta:
      "As classes gramaticais organizam as palavras conforme suas características e funções. São elas: substantivo, verbo, adjetivo, pronome, artigo, numeral, advérbio, preposição, conjunção e interjeição.",
  },
  {
    assunto: "palavraVariavel",
    palavras: ["palavra variavel", "palavras variaveis"],
    resposta:
      "Palavras variáveis podem sofrer flexões de gênero, número, pessoa, tempo ou modo. Exemplos: substantivos, adjetivos, artigos, numerais, pronomes e verbos.",
  },
  {
    assunto: "palavraInvariavel",
    palavras: ["palavra invariavel", "palavras invariaveis"],
    resposta:
      "Palavras invariáveis não sofrem flexão de gênero ou número. Exemplos: advérbios, preposições, conjunções e interjeições.",
  },
  {
    assunto: "flexaoVerbal",
    palavras: ["flexao verbal"],
    resposta:
      "Flexão verbal modifica o verbo para indicar pessoa, número, tempo, modo e, em algumas formas, voz. Exemplo: estudo, estudamos e estudaram.",
  },
  {
    assunto: "conjugacaoVerbal",
    palavras: ["conjugacao verbal", "conjugar verbo"],
    resposta:
      "Conjugação verbal é o conjunto de formas que um verbo assume conforme pessoa, número, tempo e modo. Os verbos portugueses pertencem às conjugações terminadas em -ar, -er e -ir.",
  },
  {
    assunto: "primeiraConjugacao",
    palavras: ["primeira conjugacao"],
    resposta:
      "A primeira conjugação reúne verbos terminados em -ar. Exemplos: cantar, estudar, brincar e falar.",
  },
  {
    assunto: "segundaConjugacao",
    palavras: ["segunda conjugacao"],
    resposta:
      "A segunda conjugação reúne verbos terminados em -er. Exemplos: vender, comer, aprender e escrever.",
  },
  {
    assunto: "terceiraConjugacao",
    palavras: ["terceira conjugacao"],
    resposta:
      "A terceira conjugação reúne verbos terminados em -ir. Exemplos: partir, dividir, assistir e sorrir.",
  },
  {
    assunto: "locucaoVerbal",
    palavras: ["locucao verbal", "locucoes verbais"],
    resposta:
      "Locução verbal é formada por dois ou mais verbos que funcionam juntos como uma única unidade verbal. Exemplo: 'estou estudando', em que estou e estudando formam uma locução verbal.",
  },
  {
    assunto: "locucaoAdverbial",
    palavras: ["locucao adverbial"],
    resposta:
      "Locução adverbial é um conjunto de palavras que exerce a função de advérbio. Exemplos: às vezes, de repente, com certeza e à noite.",
  },
  {
    assunto: "locucaoPrepositiva",
    palavras: ["locucao prepositiva"],
    resposta:
      "Locução prepositiva é um conjunto de palavras que funciona como preposição. Exemplos: por causa de, em frente a e de acordo com.",
  },
  {
    assunto: "locucaoConjuntiva",
    palavras: ["locucao conjuntiva"],
    resposta:
      "Locução conjuntiva é um conjunto de palavras que funciona como conjunção. Exemplos: já que, ainda que, assim que e desde que.",
  },
  {
    assunto: "locucaoAdjetiva",
    palavras: ["locucao adjetiva"],
    resposta:
      "Locução adjetiva é uma expressão formada por mais de uma palavra que exerce função de adjetivo. Exemplo: 'amor de mãe', em que de mãe caracteriza amor.",
  },
  {
    assunto: "locucaoNominal",
    palavras: ["locucao nominal"],
    resposta:
      "Locução nominal é um grupo de palavras que funciona como uma unidade com valor de nome. O sentido depende da expressão e do contexto em que ela aparece.",
  },
  {
    assunto: "radicaisGregos",
    palavras: ["radicais gregos"],
    resposta:
      "Radicais gregos aparecem em palavras de origem grega. Exemplos: bio (vida), geo (terra), tele (distância) e grafia (escrita).",
  },
  {
    assunto: "radicaisLatinos",
    palavras: ["radicais latinos"],
    resposta:
      "Radicais latinos são elementos de origem latina presentes em palavras do português. Exemplos: aqua (água), bene (bem), manu (mão) e ped (pé).",
  },
  {
    assunto: "morfema",
    palavras: ["morfema", "morfemas"],
    resposta:
      "Morfema é a menor unidade linguística que possui significado ou função gramatical. Radical, prefixos, sufixos e desinências são exemplos de morfemas.",
  },
  {
    assunto: "alomorfia",
    palavras: ["alomorfia", "alomorfe"],
    resposta:
      "Alomorfia é a existência de diferentes formas de um mesmo morfema, sem alteração essencial de sua função. É um fenômeno estudado na estrutura das palavras.",
  },
  {
    assunto: "vogalDeLigacao",
    palavras: ["vogal de ligacao"],
    resposta:
      "Vogal de ligação é um elemento usado para facilitar a pronúncia na formação de palavras. Ela não acrescenta, por si só, um significado lexical ao termo.",
  },
];

const baseConhecimentoParte2 = [
  // 102–144: ANÁLISE SINTÁTICA

  {
    assunto: "sujeito",
    palavras: ["sujeito", "quem pratica a acao", "termo principal da oracao"],
    resposta:
      "O sujeito é o termo da oração sobre o qual se declara alguma coisa. Exemplo: 'Maria estudou'. Maria é o sujeito.",
  },
  {
    assunto: "predicado",
    palavras: ["predicado", "o que se declara sobre o sujeito"],
    resposta:
      "O predicado é tudo aquilo que se declara sobre o sujeito. Exemplo: em 'João correu', 'correu' é o predicado.",
  },
  {
    assunto: "sujeito simples",
    palavras: ["sujeito simples"],
    resposta:
      "O sujeito simples possui apenas um núcleo. Exemplo: 'Os alunos estudaram'. O núcleo é 'alunos'.",
  },
  {
    assunto: "sujeito composto",
    palavras: ["sujeito composto"],
    resposta:
      "O sujeito composto possui dois ou mais núcleos. Exemplo: 'Pedro e Ana viajaram'. Os núcleos são Pedro e Ana.",
  },
  {
    assunto: "sujeito oculto",
    palavras: ["sujeito oculto", "sujeito desinencial", "sujeito eliptico"],
    resposta:
      "O sujeito oculto não aparece escrito na oração, mas pode ser identificado pela forma verbal ou pelo contexto. Exemplo: 'Estudamos muito'. O sujeito é nós.",
  },
  {
    assunto: "sujeito indeterminado",
    palavras: ["sujeito indeterminado"],
    resposta:
      "O sujeito indeterminado ocorre quando não sabemos ou não queremos identificar quem pratica a ação. Exemplo: 'Disseram que haverá prova'.",
  },
  {
    assunto: "sujeito inexistente",
    palavras: ["sujeito inexistente", "oracao sem sujeito"],
    resposta:
      "A oração sem sujeito ocorre com verbos impessoais. Exemplos: 'Choveu ontem', 'Há muitos alunos' e 'Faz dois anos'.",
  },
  {
    assunto: "nucleo do sujeito",
    palavras: ["nucleo do sujeito", "nucleo sujeito"],
    resposta:
      "O núcleo do sujeito é a palavra mais importante do sujeito, geralmente um substantivo ou pronome. Exemplo: 'Os meus amigos chegaram'. O núcleo é 'amigos'.",
  },
  {
    assunto: "predicado verbal",
    palavras: ["predicado verbal"],
    resposta:
      "O predicado verbal apresenta como núcleo um verbo significativo, que indica ação ou acontecimento. Exemplo: 'O menino correu'.",
  },
  {
    assunto: "predicado nominal",
    palavras: ["predicado nominal"],
    resposta:
      "O predicado nominal apresenta um nome como núcleo e geralmente possui verbo de ligação. Exemplo: 'A menina está feliz'.",
  },
  {
    assunto: "predicado verbo-nominal",
    palavras: ["predicado verbo nominal", "predicado verbo-nominal"],
    resposta:
      "O predicado verbo-nominal apresenta dois núcleos: um verbo significativo e um predicativo. Exemplo: 'Os alunos chegaram cansados'.",
  },
  {
    assunto: "predicativo do sujeito",
    palavras: ["predicativo do sujeito"],
    resposta:
      "O predicativo do sujeito atribui uma característica ou estado ao sujeito. Exemplo: 'Pedro está feliz'. Feliz é o predicativo.",
  },
  {
    assunto: "predicativo do objeto",
    palavras: ["predicativo do objeto"],
    resposta:
      "O predicativo do objeto atribui uma característica ao objeto. Exemplo: 'Considero a prova difícil'. Difícil caracteriza o objeto 'a prova'.",
  },
  {
    assunto: "objeto direto",
    palavras: ["objeto direto"],
    resposta:
      "O objeto direto completa o sentido de um verbo transitivo direto, normalmente sem preposição obrigatória. Exemplo: 'Comprei um livro'.",
  },
  {
    assunto: "objeto indireto",
    palavras: ["objeto indireto"],
    resposta:
      "O objeto indireto completa o sentido de um verbo transitivo indireto e vem acompanhado de preposição. Exemplo: 'Gosto de música'.",
  },
  {
    assunto: "complemento nominal",
    palavras: ["complemento nominal"],
    resposta:
      "O complemento nominal completa o sentido de um nome, como substantivo, adjetivo ou advérbio, geralmente com preposição. Exemplo: 'Tenho necessidade de ajuda'.",
  },
  {
    assunto: "agente da passiva",
    palavras: ["agente da passiva"],
    resposta:
      "O agente da passiva indica quem pratica a ação em uma oração na voz passiva. Exemplo: 'O livro foi escrito pelo autor'.",
  },
  {
    assunto: "adjunto adnominal",
    palavras: ["adjunto adnominal"],
    resposta:
      "O adjunto adnominal acompanha um substantivo, determinando-o ou caracterizando-o. Pode ser artigo, adjetivo, pronome ou numeral. Exemplo: 'Meu novo caderno'.",
  },
  {
    assunto: "adjunto adverbial",
    palavras: ["adjunto adverbial"],
    resposta:
      "O adjunto adverbial indica circunstâncias como tempo, lugar, modo, causa e intensidade. Exemplo: 'Cheguei cedo'. Cedo indica tempo.",
  },
  {
    assunto: "aposto",
    palavras: ["aposto", "termo explicativo"],
    resposta:
      "O aposto explica, resume, especifica ou enumera outro termo da oração. Exemplo: 'Machado de Assis, grande escritor brasileiro, nasceu no Rio de Janeiro'.",
  },
  {
    assunto: "vocativo",
    palavras: ["vocativo"],
    resposta:
      "O vocativo é usado para chamar ou interpelar alguém. Exemplo: 'Miguel, venha aqui!'. Ele costuma ser separado por vírgula.",
  },
  {
    assunto: "transitividade verbal",
    palavras: ["transitividade verbal", "transitividade do verbo"],
    resposta:
      "A transitividade verbal indica se o verbo precisa de complemento para completar seu sentido. Os verbos podem ser intransitivos, transitivos diretos, indiretos ou diretos e indiretos.",
  },
  {
    assunto: "verbo intransitivo",
    palavras: ["verbo intransitivo"],
    resposta:
      "O verbo intransitivo não precisa de complemento para ter sentido completo. Exemplo: 'O bebê nasceu'.",
  },
  {
    assunto: "verbo transitivo direto",
    palavras: ["verbo transitivo direto"],
    resposta:
      "O verbo transitivo direto exige um complemento sem preposição obrigatória. Exemplo: 'Comprei uma bicicleta'.",
  },
  {
    assunto: "verbo transitivo indireto",
    palavras: ["verbo transitivo indireto"],
    resposta:
      "O verbo transitivo indireto exige um complemento introduzido por preposição. Exemplo: 'Preciso de ajuda'.",
  },
  {
    assunto: "verbo transitivo direto e indireto",
    palavras: ["verbo transitivo direto e indireto", "verbo bitransitivo"],
    resposta:
      "Esse verbo exige dois complementos: um objeto direto e um objeto indireto. Exemplo: 'Entreguei o trabalho ao professor'.",
  },
  {
    assunto: "frase",
    palavras: ["frase", "o que e frase"],
    resposta:
      "Frase é um enunciado que transmite uma mensagem com sentido completo. Pode ter verbo ou não. Exemplo: 'Que lindo!'.",
  },
  {
    assunto: "oracao",
    palavras: ["oracao", "o que e oracao"],
    resposta:
      "Oração é um enunciado que apresenta verbo ou locução verbal. Exemplo: 'Os estudantes aprenderam'.",
  },
  {
    assunto: "periodo simples",
    palavras: ["periodo simples"],
    resposta:
      "O período simples apresenta apenas uma oração, ou seja, possui um único verbo ou locução verbal. Exemplo: 'O aluno estudou'.",
  },
  {
    assunto: "periodo composto",
    palavras: ["periodo composto"],
    resposta:
      "O período composto apresenta duas ou mais orações. Exemplo: 'Estudei bastante e passei na prova'.",
  },
  {
    assunto: "voz ativa",
    palavras: ["voz ativa"],
    resposta:
      "Na voz ativa, o sujeito pratica a ação verbal. Exemplo: 'O professor explicou a matéria'.",
  },
  {
    assunto: "voz passiva",
    palavras: ["voz passiva"],
    resposta:
      "Na voz passiva, o sujeito recebe ou sofre a ação verbal. Exemplo: 'A matéria foi explicada pelo professor'.",
  },
  {
    assunto: "voz reflexiva",
    palavras: ["voz reflexiva"],
    resposta:
      "Na voz reflexiva, o sujeito pratica e recebe a ação ao mesmo tempo. Exemplo: 'A menina se penteou'.",
  },
  {
    assunto: "concordancia verbal",
    palavras: ["concordancia verbal"],
    resposta:
      "A concordância verbal determina que o verbo concorde em número e pessoa com o sujeito. Exemplo: 'Os alunos estudam'.",
  },
  {
    assunto: "concordancia nominal",
    palavras: ["concordancia nominal"],
    resposta:
      "A concordância nominal estabelece a harmonia de gênero e número entre substantivos e palavras relacionadas a eles. Exemplo: 'As meninas estudiosas'.",
  },
  {
    assunto: "regencia verbal",
    palavras: ["regencia verbal"],
    resposta:
      "A regência verbal estuda a relação entre os verbos e seus complementos, incluindo o uso de preposições. Exemplo: 'Gosto de chocolate'.",
  },
  {
    assunto: "regencia nominal",
    palavras: ["regencia nominal"],
    resposta:
      "A regência nominal estuda a relação entre nomes e seus complementos, incluindo as preposições exigidas. Exemplo: 'Tenho orgulho de você'.",
  },
  {
    assunto: "crase",
    palavras: ["crase", "acento grave"],
    resposta:
      "A crase é a fusão da preposição 'a' com o artigo feminino 'a' ou com determinados pronomes. É indicada pelo acento grave: à. Exemplo: 'Fui à escola'.",
  },
  {
    assunto: "pontuacao",
    palavras: ["pontuacao", "sinais de pontuacao"],
    resposta:
      "A pontuação organiza o texto e ajuda a transmitir seu sentido. Os principais sinais são ponto final, vírgula, ponto e vírgula, dois-pontos, interrogação e exclamação.",
  },
  {
    assunto: "uso da virgula",
    palavras: ["uso da virgula", "virgula"],
    resposta:
      "A vírgula pode separar elementos de uma lista, vocativos, apostos e orações, entre outros usos. Em regra, não se separa o sujeito do verbo por vírgula.",
  },
  {
    assunto: "termos essenciais da oracao",
    palavras: ["termos essenciais da oracao"],
    resposta:
      "Os termos essenciais da oração são sujeito e predicado. Eles formam a estrutura básica de muitas orações.",
  },
  {
    assunto: "termos integrantes da oracao",
    palavras: ["termos integrantes da oracao"],
    resposta:
      "Os termos integrantes da oração completam o sentido de outros termos. São eles: objeto direto, objeto indireto, complemento nominal e agente da passiva.",
  },
  {
    assunto: "termos acessórios da oracao",
    palavras: ["termos acessorios da oracao"],
    resposta:
      "Os termos acessórios acrescentam informações à oração. São eles: adjunto adnominal, adjunto adverbial e aposto. O vocativo é um termo independente.",
  },

  // 145–174: ORAÇÕES COORDENADAS E SUBORDINADAS

  {
    assunto: "oracao coordenada",
    palavras: ["oracao coordenada", "oracoes coordenadas"],
    resposta:
      "A oração coordenada é sintaticamente independente de outra oração do período. Pode aparecer ligada por conjunção ou sem conjunção.",
  },
  {
    assunto: "coordenacao assindetica",
    palavras: ["coordenacao assindetica", "oracao coordenada assindetica"],
    resposta:
      "A coordenação assindética ocorre quando as orações coordenadas não são ligadas por conjunção. Exemplo: 'Cheguei, sentei, comecei a estudar'.",
  },
  {
    assunto: "coordenacao sindetica",
    palavras: ["coordenacao sindetica", "oracao coordenada sindetica"],
    resposta:
      "A coordenação sindética ocorre quando as orações coordenadas são ligadas por conjunções. Exemplo: 'Estudei e passei'.",
  },
  {
    assunto: "coordenada aditiva",
    palavras: ["oracao coordenada aditiva", "coordenada aditiva"],
    resposta:
      "A oração coordenada sindética aditiva expressa ideia de soma. Usa conjunções como 'e', 'nem' e 'mas também'. Exemplo: 'Estudei e fiz os exercícios'.",
  },
  {
    assunto: "coordenada adversativa",
    palavras: ["oracao coordenada adversativa", "coordenada adversativa"],
    resposta:
      "A oração coordenada sindética adversativa expressa oposição ou contraste. Usa conjunções como 'mas', 'porém', 'contudo' e 'entretanto'.",
  },
  {
    assunto: "coordenada alternativa",
    palavras: ["oracao coordenada alternativa", "coordenada alternativa"],
    resposta:
      "A oração coordenada sindética alternativa expressa alternância ou escolha. Usa expressões como 'ou... ou' e 'ora... ora'.",
  },
  {
    assunto: "coordenada conclusiva",
    palavras: ["oracao coordenada conclusiva", "coordenada conclusiva"],
    resposta:
      "A oração coordenada sindética conclusiva apresenta uma conclusão. Usa conjunções como 'logo', 'portanto', 'por isso' e 'assim'.",
  },
  {
    assunto: "coordenada explicativa",
    palavras: ["oracao coordenada explicativa", "coordenada explicativa"],
    resposta:
      "A oração coordenada sindética explicativa apresenta uma explicação ou justificativa. Usa conjunções como 'porque', 'que' e 'pois'.",
  },
  {
    assunto: "oracao subordinada",
    palavras: ["oracao subordinada", "oracoes subordinadas"],
    resposta:
      "A oração subordinada depende sintaticamente de outra oração, chamada principal. Pode exercer função de substantivo, adjetivo ou advérbio.",
  },
  {
    assunto: "subordinada substantiva",
    palavras: ["oracao subordinada substantiva", "subordinada substantiva"],
    resposta:
      "A oração subordinada substantiva exerce função semelhante à de um substantivo. Exemplo: 'Espero que você venha'. A oração 'que você venha' completa o sentido de espero.",
  },
  {
    assunto: "substantiva subjetiva",
    palavras: [
      "substantiva subjetiva",
      "oracao subordinada substantiva subjetiva",
    ],
    resposta:
      "A oração subordinada substantiva subjetiva exerce a função de sujeito da oração principal. Exemplo: 'É importante que você estude'.",
  },
  {
    assunto: "substantiva objetiva direta",
    palavras: [
      "substantiva objetiva direta",
      "oracao subordinada substantiva objetiva direta",
    ],
    resposta:
      "A oração subordinada substantiva objetiva direta exerce a função de objeto direto. Exemplo: 'Desejo que você seja feliz'.",
  },
  {
    assunto: "substantiva objetiva indireta",
    palavras: [
      "substantiva objetiva indireta",
      "oracao subordinada substantiva objetiva indireta",
    ],
    resposta:
      "A oração subordinada substantiva objetiva indireta exerce a função de objeto indireto. Exemplo: 'Lembro-me de que você esteve aqui'.",
  },
  {
    assunto: "substantiva completiva nominal",
    palavras: [
      "substantiva completiva nominal",
      "oracao subordinada substantiva completiva nominal",
    ],
    resposta:
      "A oração subordinada substantiva completiva nominal completa o sentido de um nome da oração principal. Exemplo: 'Tenho certeza de que ele virá'.",
  },
  {
    assunto: "substantiva predicativa",
    palavras: [
      "substantiva predicativa",
      "oracao subordinada substantiva predicativa",
    ],
    resposta:
      "A oração subordinada substantiva predicativa exerce a função de predicativo do sujeito. Exemplo: 'Meu desejo é que todos aprendam'.",
  },
  {
    assunto: "substantiva apositiva",
    palavras: [
      "substantiva apositiva",
      "oracao subordinada substantiva apositiva",
    ],
    resposta:
      "A oração subordinada substantiva apositiva funciona como aposto, explicando um termo anterior. Exemplo: 'Só quero uma coisa: que você seja feliz'.",
  },
  {
    assunto: "subordinada adjetiva",
    palavras: ["oracao subordinada adjetiva", "subordinada adjetiva"],
    resposta:
      "A oração subordinada adjetiva caracteriza ou explica um substantivo da oração principal. Geralmente começa com um pronome relativo.",
  },
  {
    assunto: "adjetiva restritiva",
    palavras: ["adjetiva restritiva", "oracao subordinada adjetiva restritiva"],
    resposta:
      "A oração subordinada adjetiva restritiva limita o significado do substantivo e não é separada por vírgulas. Exemplo: 'Os alunos que estudaram passaram'.",
  },
  {
    assunto: "adjetiva explicativa",
    palavras: [
      "adjetiva explicativa",
      "oracao subordinada adjetiva explicativa",
    ],
    resposta:
      "A oração subordinada adjetiva explicativa acrescenta uma informação sobre o substantivo e é isolada por vírgulas. Exemplo: 'Meu irmão, que mora longe, virá'.",
  },
  {
    assunto: "subordinada adverbial",
    palavras: ["oracao subordinada adverbial", "subordinada adverbial"],
    resposta:
      "A oração subordinada adverbial exerce função semelhante à de um advérbio, indicando circunstâncias como causa, tempo, condição e finalidade.",
  },
  {
    assunto: "adverbial causal",
    palavras: ["adverbial causal", "oracao subordinada adverbial causal"],
    resposta:
      "A oração subordinada adverbial causal indica o motivo de um acontecimento. Exemplo: 'Fiquei em casa porque estava doente'.",
  },
  {
    assunto: "adverbial consecutiva",
    palavras: [
      "adverbial consecutiva",
      "oracao subordinada adverbial consecutiva",
    ],
    resposta:
      "A oração subordinada adverbial consecutiva indica uma consequência. Exemplo: 'Estudou tanto que ficou cansado'.",
  },
  {
    assunto: "adverbial condicional",
    palavras: [
      "adverbial condicional",
      "oracao subordinada adverbial condicional",
    ],
    resposta:
      "A oração subordinada adverbial condicional expressa uma condição para que algo aconteça. Exemplo: 'Se estudar, aprenderá'.",
  },
  {
    assunto: "adverbial concessiva",
    palavras: [
      "adverbial concessiva",
      "oracao subordinada adverbial concessiva",
    ],
    resposta:
      "A oração subordinada adverbial concessiva apresenta uma ideia contrária à expectativa, sem impedir o acontecimento principal. Exemplo: 'Embora estivesse cansado, continuou'.",
  },
  {
    assunto: "adverbial comparativa",
    palavras: [
      "adverbial comparativa",
      "oracao subordinada adverbial comparativa",
    ],
    resposta:
      "A oração subordinada adverbial comparativa estabelece uma comparação. Exemplo: 'Ele corre como um atleta profissional'.",
  },
  {
    assunto: "adverbial conformativa",
    palavras: [
      "adverbial conformativa",
      "oracao subordinada adverbial conformativa",
    ],
    resposta:
      "A oração subordinada adverbial conformativa indica conformidade ou acordo com algo. Exemplo: 'Fiz tudo conforme você explicou'.",
  },
  {
    assunto: "adverbial final",
    palavras: ["adverbial final", "oracao subordinada adverbial final"],
    resposta:
      "A oração subordinada adverbial final indica finalidade ou objetivo. Exemplo: 'Estudei para que pudesse passar'.",
  },
  {
    assunto: "adverbial proporcional",
    palavras: [
      "adverbial proporcional",
      "oracao subordinada adverbial proporcional",
    ],
    resposta:
      "A oração subordinada adverbial proporcional indica uma relação de proporção entre acontecimentos. Exemplo: 'À medida que estudava, aprendia mais'.",
  },
  {
    assunto: "adverbial temporal",
    palavras: ["adverbial temporal", "oracao subordinada adverbial temporal"],
    resposta:
      "A oração subordinada adverbial temporal indica o momento em que algo acontece. Exemplo: 'Quando cheguei, a aula começou'.",
  },
  {
    assunto: "oracao reduzida",
    palavras: ["oracao reduzida", "oracoes reduzidas"],
    resposta:
      "A oração reduzida não apresenta conjunção ou pronome relativo introdutório e possui verbo em uma forma nominal: infinitivo, gerúndio ou particípio. Exemplo: 'Ao chegar, avise'.",
  },

  // 175–198: SEMÂNTICA E SIGNIFICAÇÃO

  {
    assunto: "semantica",
    palavras: ["semantica", "significado das palavras"],
    resposta:
      "A semântica é a área que estuda os significados das palavras, expressões e frases, considerando também o contexto em que são utilizadas.",
  },
  {
    assunto: "sinonimo",
    palavras: ["sinonimo", "sinonimos"],
    resposta:
      "Sinônimos são palavras que apresentam significados iguais ou semelhantes. Exemplo: 'feliz' e 'contente'.",
  },
  {
    assunto: "antonimo",
    palavras: ["antonimo", "antonimos"],
    resposta:
      "Antônimos são palavras que apresentam significados opostos. Exemplo: 'alto' e 'baixo'.",
  },
  {
    assunto: "homonimos",
    palavras: ["homonimos", "palavras homonimas"],
    resposta:
      "Homônimos são palavras que possuem a mesma pronúncia ou escrita, mas apresentam significados diferentes. Exemplo: 'manga' pode ser uma fruta ou parte de uma roupa.",
  },
  {
    assunto: "homofonos",
    palavras: ["homofonos", "palavras homofonas"],
    resposta:
      "Homófonos são palavras que possuem a mesma pronúncia, mas escrita e significado diferentes. Exemplo: 'cela' e 'sela'.",
  },
  {
    assunto: "homografos",
    palavras: ["homografos", "palavras homografas"],
    resposta:
      "Homógrafos são palavras com a mesma grafia, mas significados diferentes e, em alguns casos, pronúncias diferentes. Exemplo: 'colher' (utensílio) e 'colher' (verbo).",
  },
  {
    assunto: "paronimos",
    palavras: ["paronimos", "palavras paronimas"],
    resposta:
      "Parônimos são palavras parecidas na escrita ou na pronúncia, mas com significados diferentes. Exemplo: 'descrição' e 'discrição'.",
  },
  {
    assunto: "polissemia",
    palavras: [
      "polissemia",
      "palavra polissêmica",
      "palavra com varios sentidos",
    ],
    resposta:
      "Polissemia é a característica de uma palavra que possui vários significados relacionados, dependendo do contexto. Exemplo: 'cabeça' pode indicar uma parte do corpo ou o líder de um grupo.",
  },
  {
    assunto: "ambiguidade",
    palavras: ["ambiguidade", "duplo sentido"],
    resposta:
      "Ambiguidade acontece quando uma frase pode apresentar mais de uma interpretação. Exemplo: 'Vi o homem com o binóculo' pode indicar quem usava o binóculo ou quem estava com ele.",
  },
  {
    assunto: "denotacao",
    palavras: ["denotacao", "sentido denotativo", "sentido literal"],
    resposta:
      "Denotação é o uso da palavra em seu sentido literal, direto e mais comum. Exemplo: 'A criança quebrou o copo'.",
  },
  {
    assunto: "conotacao",
    palavras: ["conotacao", "sentido conotativo", "sentido figurado"],
    resposta:
      "Conotação é o uso da palavra em sentido figurado ou simbólico. Exemplo: 'Ele tem um coração de pedra'.",
  },
  {
    assunto: "hiperonimo",
    palavras: ["hiperonimo", "hiperonimos"],
    resposta:
      "Hiperônimo é uma palavra de sentido mais amplo que engloba outras. Exemplo: 'fruta' é hiperônimo de 'maçã', 'banana' e 'uva'.",
  },
  {
    assunto: "hiponimo",
    palavras: ["hiponimo", "hiponimos"],
    resposta:
      "Hipônimo é uma palavra de sentido mais específico, incluída em outra de sentido mais amplo. Exemplo: 'maçã' é hipônimo de 'fruta'.",
  },
  {
    assunto: "campo semantico",
    palavras: ["campo semantico", "campos semanticos"],
    resposta:
      "Campo semântico é o conjunto de sentidos que uma palavra pode assumir conforme o contexto. Exemplo: 'partir' pode significar quebrar, dividir ou ir embora.",
  },
  {
    assunto: "campo lexical",
    palavras: ["campo lexical", "campos lexicais"],
    resposta:
      "Campo lexical é o conjunto de palavras que pertencem a uma mesma área ou tema. Exemplo: no campo lexical de futebol estão bola, gol, jogador e estádio.",
  },
  {
    assunto: "ironia",
    palavras: ["ironia", "sentido ironico"],
    resposta:
      "Ironia é uma forma de expressão em que se diz algo querendo transmitir um sentido diferente, muitas vezes contrário ao literal. Exemplo: dizer 'Que ótimo!' quando algo dá errado.",
  },
  {
    assunto: "eufemismo",
    palavras: ["eufemismo"],
    resposta:
      "Eufemismo é o uso de uma expressão mais suave para tratar de algo desagradável ou delicado. Exemplo: 'Ele partiu desta para melhor' em vez de dizer que morreu.",
  },
  {
    assunto: "hiperbole",
    palavras: ["hiperbole", "exagero na linguagem"],
    resposta:
      "Hipérbole é o exagero intencional para dar ênfase a uma ideia. Exemplo: 'Estou morrendo de fome'.",
  },
  {
    assunto: "metafora",
    palavras: ["metafora"],
    resposta:
      "Metáfora é uma comparação implícita entre elementos diferentes, baseada em uma característica em comum. Exemplo: 'A vida é uma viagem'.",
  },
  {
    assunto: "metonimia",
    palavras: ["metonimia"],
    resposta:
      "Metonímia é a substituição de uma palavra por outra com a qual mantém uma relação de proximidade. Exemplo: 'Li Machado de Assis', significando que li uma obra do autor.",
  },
  {
    assunto: "catacrese",
    palavras: ["catacrese"],
    resposta:
      "Catacrese é o uso de uma palavra por falta de um termo específico para determinada situação. Exemplo: 'pé da mesa' e 'braço da cadeira'.",
  },
  {
    assunto: "sinestesia",
    palavras: ["sinestesia"],
    resposta:
      "Sinestesia é a mistura de sensações relacionadas a diferentes sentidos. Exemplo: 'Uma voz doce'.",
  },
  {
    assunto: "antitese",
    palavras: ["antitese"],
    resposta:
      "Antítese é a aproximação de ideias ou palavras de sentidos opostos. Exemplo: 'O amor e o ódio caminham juntos'.",
  },
  {
    assunto: "paradoxo",
    palavras: ["paradoxo"],
    resposta:
      "Paradoxo é uma ideia aparentemente contraditória que pode apresentar um sentido profundo. Exemplo: 'Estou cego de tanto ver'.",
  },
];

const baseConhecimentoParte3 = [
  // 199–217: FIGURAS DE LINGUAGEM

  {
    assunto: "figuras de linguagem",
    palavras: ["figuras de linguagem", "figura de linguagem"],
    resposta:
      "Figuras de linguagem são recursos usados para tornar a comunicação mais expressiva. Exemplos: metáfora, comparação, hipérbole, ironia e personificação.",
  },
  {
    assunto: "comparacao",
    palavras: ["comparacao", "figura de comparacao"],
    resposta:
      "A comparação aproxima dois elementos usando termos comparativos, como 'como', 'tal qual' e 'parece'. Exemplo: 'Ela é forte como uma rocha'.",
  },
  {
    assunto: "personificacao",
    palavras: ["personificacao", "prosopopeia"],
    resposta:
      "Personificação atribui características ou ações humanas a animais, objetos ou elementos da natureza. Exemplo: 'O vento sussurrava'.",
  },
  {
    assunto: "aliteracao",
    palavras: ["aliteracao"],
    resposta:
      "Aliteração é a repetição de sons consonantais para produzir um efeito sonoro. Exemplo: 'O rato roeu a roupa do rei de Roma'.",
  },
  {
    assunto: "assonancia",
    palavras: ["assonancia"],
    resposta:
      "Assonância é a repetição de sons vocálicos em palavras próximas, criando um efeito sonoro. É comum em poemas e músicas.",
  },
  {
    assunto: "pleonasmo",
    palavras: ["pleonasmo"],
    resposta:
      "Pleonasmo é a repetição de uma ideia. Pode ser usado intencionalmente para dar ênfase, como 'Vi com meus próprios olhos', ou ser considerado um vício de linguagem.",
  },
  {
    assunto: "elipse",
    palavras: ["elipse"],
    resposta:
      "Elipse é a omissão de um termo que pode ser identificado pelo contexto. Exemplo: 'Na sala, apenas dois alunos'. O verbo 'havia' está subentendido.",
  },
  {
    assunto: "zeugma",
    palavras: ["zeugma"],
    resposta:
      "Zeugma é a omissão de um termo que já apareceu anteriormente. Exemplo: 'Eu gosto de português; ela, de matemática'. O verbo 'gosta' foi omitido.",
  },
  {
    assunto: "hiperbato",
    palavras: ["hiperbato", "inversao sintatica"],
    resposta:
      "Hipérbato é a inversão da ordem habitual dos termos de uma oração. Exemplo: 'De tudo, ao meu amor serei atento'.",
  },
  {
    assunto: "anacoluto",
    palavras: ["anacoluto"],
    resposta:
      "Anacoluto ocorre quando um termo fica solto na estrutura sintática da frase, sem ligação gramatical direta com o restante. Exemplo: 'Eu, parece que ninguém me entende'.",
  },
  {
    assunto: "gradação",
    palavras: ["gradacao"],
    resposta:
      "Gradação é a apresentação de ideias em uma sequência crescente ou decrescente de intensidade. Exemplo: 'Sussurrou, falou, gritou'.",
  },
  {
    assunto: "antonomasia",
    palavras: ["antonomasia"],
    resposta:
      "Antonomásia é a substituição de um nome próprio por uma característica ou título conhecido. Exemplo: chamar Pelé de 'Rei do Futebol'.",
  },
  {
    assunto: "paronomasia",
    palavras: ["paronomasia"],
    resposta:
      "Paronomásia é o uso de palavras parecidas na escrita ou no som, mas com significados diferentes, criando um efeito expressivo.",
  },
  {
    assunto: "litote",
    palavras: ["litote", "litotes"],
    resposta:
      "Litote é uma figura de linguagem que afirma algo por meio da negação do contrário. Exemplo: 'Ele não é nada bobo', querendo dizer que ele é esperto.",
  },
  {
    assunto: "apóstrofe",
    palavras: ["apostrofe"],
    resposta:
      "Apóstrofe é uma figura de linguagem em que o autor se dirige diretamente a alguém ou a algo, real ou imaginário. Exemplo: 'Ó mar, por que estás tão agitado?'.",
  },
  {
    assunto: "perifrase",
    palavras: ["perifrase"],
    resposta:
      "Perífrase é a substituição de um nome por uma expressão que o caracteriza. Exemplo: 'Cidade Maravilhosa' para se referir ao Rio de Janeiro.",
  },
  {
    assunto: "alegoria",
    palavras: ["alegoria"],
    resposta:
      "Alegoria é uma representação de ideias abstratas por meio de imagens, personagens ou situações concretas. É comum em fábulas e narrativas simbólicas.",
  },
  {
    assunto: "figuras de pensamento",
    palavras: ["figuras de pensamento"],
    resposta:
      "Figuras de pensamento são recursos expressivos que trabalham com ideias e sentidos. Exemplos: ironia, antítese, paradoxo, hipérbole e eufemismo.",
  },
  {
    assunto: "figuras de construcao",
    palavras: ["figuras de construcao", "figuras de sintaxe"],
    resposta:
      "Figuras de construção alteram a estrutura habitual da frase para criar expressividade. Exemplos: elipse, zeugma, hipérbato e anacoluto.",
  },

  // 218–232: ORTOGRAFIA E ACENTUAÇÃO

  {
    assunto: "ortografia",
    palavras: ["ortografia", "escrita correta"],
    resposta:
      "Ortografia é o conjunto de regras que determina a maneira correta de escrever as palavras de uma língua.",
  },
  {
    assunto: "acentuacao",
    palavras: ["acentuacao", "acentuacao grafica"],
    resposta:
      "Acentuação gráfica é o uso de sinais como o acento agudo e o circunflexo para indicar a pronúncia ou a tonicidade de determinadas palavras.",
  },
  {
    assunto: "oxitona",
    palavras: ["oxitona", "palavra oxitona"],
    resposta:
      "Oxítona é a palavra cuja última sílaba é a mais forte. Exemplos: café, cipó, também e papel.",
  },
  {
    assunto: "paroxitona",
    palavras: ["paroxitona", "palavra paroxitona"],
    resposta:
      "Paroxítona é a palavra cuja penúltima sílaba é a mais forte. Exemplos: fácil, mesa, lápis e caráter.",
  },
  {
    assunto: "proparoxitona",
    palavras: ["proparoxitona", "palavra proparoxitona"],
    resposta:
      "Proparoxítona é a palavra cuja antepenúltima sílaba é a mais forte. Todas as proparoxítonas são acentuadas. Exemplos: médico, lâmpada e matemática.",
  },
  {
    assunto: "hiato",
    palavras: ["hiato"],
    resposta:
      "Hiato acontece quando duas vogais ficam em sílabas diferentes. Exemplos: sa-ú-de, pa-ís e ba-ú.",
  },
  {
    assunto: "ditongo",
    palavras: ["ditongo"],
    resposta:
      "Ditongo é o encontro de uma vogal e uma semivogal na mesma sílaba. Exemplos: pai, céu e noite.",
  },
  {
    assunto: "tritongo",
    palavras: ["tritongo"],
    resposta:
      "Tritongo é o encontro de semivogal, vogal e semivogal na mesma sílaba. Exemplo: Uruguai.",
  },
  {
    assunto: "hifen",
    palavras: ["hifen", "uso do hifen"],
    resposta:
      "O hífen é usado em determinadas palavras compostas e formações com prefixos. Suas regras dependem das letras e dos elementos envolvidos. Exemplos: guarda-chuva e anti-inflamatório.",
  },
  {
    assunto: "novo acordo ortografico",
    palavras: ["novo acordo ortografico", "acordo ortografico"],
    resposta:
      "O Acordo Ortográfico da Língua Portuguesa estabeleceu mudanças na escrita de palavras, como a retirada do trema em palavras portuguesas e alterações no uso do hífen e dos acentos.",
  },
  {
    assunto: "uso do por que",
    palavras: ["uso do por que", "por que separado", "por que"],
    resposta:
      "Por que, separado e sem acento, é usado principalmente em perguntas diretas ou indiretas. Exemplo: 'Por que você faltou?'. Também pode significar 'pelo qual'.",
  },
  {
    assunto: "uso do porque",
    palavras: ["uso do porque", "porque junto", "porque"],
    resposta:
      "Porque, junto e sem acento, é usado principalmente em respostas e explicações. Exemplo: 'Não fui porque estava doente'.",
  },
  {
    assunto: "uso do por quê",
    palavrasComAcento: ["uso do por quê", "por quê"],
    palavras: ["uso do por que acentuado", "por que no final da frase"],
    resposta:
      "Por quê, separado e com acento, é usado quando aparece no final de uma pergunta ou antes de uma pausa. Exemplo: 'Você saiu por quê?'.",
  },
  {
    assunto: "uso do porquê",
    palavrasComAcento: ["uso do porquê", "porquê"],
    palavras: ["uso do porque substantivo", "porquê junto com acento"],
    resposta:
      "Porquê, junto e com acento, é um substantivo e significa motivo ou razão. Exemplo: 'Não entendi o porquê da discussão'.",
  },
  {
    assunto: "mal e mau",
    palavras: ["mal e mau", "diferenca entre mal e mau"],
    resposta:
      "Mal é geralmente o contrário de bem. Mau é o contrário de bom. Exemplos: 'Ele passou mal' e 'Ele é um mau aluno'.",
  },

  // 233–242: PONTUAÇÃO

  {
    assunto: "ponto final",
    palavras: ["ponto final"],
    resposta:
      "O ponto final indica o encerramento de uma frase declarativa. Exemplo: 'Hoje teremos aula'.",
  },
  {
    assunto: "ponto e virgula",
    palavras: ["ponto e virgula"],
    resposta:
      "O ponto e vírgula marca uma pausa maior que a vírgula e menor que o ponto final. Pode separar partes de um período mais complexo.",
  },
  {
    assunto: "dois pontos",
    palavras: ["dois pontos"],
    resposta:
      "Os dois-pontos introduzem uma explicação, uma enumeração, uma citação ou uma fala. Exemplo: 'Comprei três coisas: pão, leite e queijo'.",
  },
  {
    assunto: "ponto de interrogacao",
    palavras: ["ponto de interrogacao", "ponto de pergunta"],
    resposta:
      "O ponto de interrogação é usado no final de perguntas diretas. Exemplo: 'Você estudou hoje?'.",
  },
  {
    assunto: "ponto de exclamacao",
    palavras: ["ponto de exclamacao"],
    resposta:
      "O ponto de exclamação indica emoção, surpresa, ordem ou intensidade. Exemplo: 'Que notícia maravilhosa!'.",
  },
  {
    assunto: "reticencias",
    palavras: ["reticencias"],
    resposta:
      "As reticências indicam interrupção, hesitação, suspense ou continuidade de uma ideia. São representadas por três pontos (...).",
  },
  {
    assunto: "aspas",
    palavras: ["aspas"],
    resposta:
      "As aspas podem indicar citações, destacar palavras ou expressões e marcar usos especiais de uma palavra.",
  },
  {
    assunto: "parenteses",
    palavras: ["parenteses"],
    resposta:
      "Os parênteses isolam informações complementares ou explicativas que podem ser acrescentadas ao texto.",
  },
  {
    assunto: "travessao",
    palavras: ["travessao"],
    resposta:
      "O travessão pode indicar a fala de personagens em diálogos e também isolar explicações ou comentários.",
  },
  {
    assunto: "virgula no vocativo",
    palavras: ["virgula no vocativo", "vocativo com virgula"],
    resposta:
      "O vocativo deve ser separado por vírgula. Exemplos: 'Maria, venha aqui!' e 'Venha aqui, Maria!'.",
  },

  // 243–257: CONCORDÂNCIA, REGÊNCIA E CRASE

  {
    assunto: "concordancia com sujeito composto",
    palavras: ["concordancia com sujeito composto"],
    resposta:
      "Com sujeito composto, o verbo geralmente fica no plural. Exemplo: 'Pedro e Ana estudaram'. Existem regras específicas conforme a posição e a construção do sujeito.",
  },
  {
    assunto: "concordancia com sujeito coletivo",
    palavras: ["concordancia com sujeito coletivo"],
    resposta:
      "Com sujeito coletivo no singular, o verbo normalmente fica no singular. Exemplo: 'A multidão gritou'.",
  },
  {
    assunto: "concordancia com porcentagem",
    palavras: ["concordancia com porcentagem"],
    resposta:
      "A concordância com porcentagens depende da construção. Exemplo: '30% dos alunos faltaram'. Quando não há especificação, o verbo concorda com o número: '1% faltou' e '30% faltaram'.",
  },
  {
    assunto: "concordancia com expressao de quantidade",
    palavras: ["concordancia com expressao de quantidade"],
    resposta:
      "Expressões como 'a maioria de', 'grande parte de' e 'boa parte de' podem admitir verbo no singular ou no plural, dependendo da construção e do destaque pretendido.",
  },
  {
    assunto: "concordancia com verbo haver",
    palavras: ["concordancia com verbo haver"],
    resposta:
      "Quando o verbo haver tem sentido de existir ou indica tempo decorrido, é impessoal e fica na terceira pessoa do singular. Exemplo: 'Havia muitos alunos'.",
  },
  {
    assunto: "concordancia com verbo fazer",
    palavras: ["concordancia com verbo fazer"],
    resposta:
      "Quando indica tempo decorrido ou fenômeno climático, o verbo fazer é impessoal e fica no singular. Exemplo: 'Faz dois anos que estudo aqui'.",
  },
  {
    assunto: "regencia de assistir",
    palavras: ["regencia do verbo assistir", "regencia de assistir"],
    resposta:
      "No sentido de ver ou presenciar, o verbo assistir exige a preposição 'a' na norma-padrão. Exemplo: 'Assisti ao filme'.",
  },
  {
    assunto: "regencia de preferir",
    palavras: ["regencia do verbo preferir", "regencia de preferir"],
    resposta:
      "Na norma-padrão, preferir segue a construção 'preferir uma coisa a outra'. Exemplo: 'Prefiro estudar a sair'.",
  },
  {
    assunto: "regencia de obedecer",
    palavras: ["regencia do verbo obedecer", "regencia de obedecer"],
    resposta:
      "O verbo obedecer exige a preposição 'a'. Exemplo: 'Os alunos obedeceram às regras'.",
  },
  {
    assunto: "regencia de chegar",
    palavras: ["regencia do verbo chegar", "regencia de chegar"],
    resposta:
      "Na norma-padrão, o verbo chegar, quando indica destino, costuma ser acompanhado da preposição 'a'. Exemplo: 'Cheguei à escola'.",
  },
  {
    assunto: "crase antes de palavra feminina",
    palavras: ["crase antes de palavra feminina"],
    resposta:
      "A crase pode ocorrer antes de palavras femininas quando há a fusão da preposição 'a' com o artigo feminino 'a'. Exemplo: 'Entreguei o livro à professora'.",
  },
  {
    assunto: "crase antes de verbo",
    palavras: ["crase antes de verbo"],
    resposta:
      "Não ocorre crase antes de verbos, pois eles não são acompanhados de artigo feminino. Exemplo: 'Começou a estudar'.",
  },
  {
    assunto: "crase em horas",
    palavras: ["crase em horas", "crase antes de horario"],
    resposta:
      "Em geral, usa-se crase na indicação de horas determinadas. Exemplo: 'A reunião começa às 14 horas'.",
  },
  {
    assunto: "crase em locucoes",
    palavras: ["crase em locucoes", "crase nas locucoes femininas"],
    resposta:
      "A crase costuma ser usada em locuções adverbiais, prepositivas e conjuntivas femininas. Exemplos: 'à noite', 'às vezes' e 'à medida que'.",
  },
  {
    assunto: "crase antes de pronome",
    palavras: ["crase antes de pronome"],
    resposta:
      "Em geral, não se usa crase antes de pronomes pessoais, de tratamento e indefinidos. Existem casos específicos, como 'à senhora' e 'àquela'.",
  },

  // 258–272: GÊNEROS E TIPOS TEXTUAIS

  {
    assunto: "genero textual",
    palavras: ["genero textual", "generos textuais"],
    resposta:
      "Gêneros textuais são formas de comunicação usadas em situações sociais. Exemplos: notícia, receita, carta, reportagem, poema, e-mail e entrevista.",
  },
  {
    assunto: "tipo textual",
    palavras: ["tipo textual", "tipos textuais"],
    resposta:
      "Tipos textuais são estruturas fundamentais de organização dos textos. Os principais são narração, descrição, dissertação, exposição e injunção.",
  },
  {
    assunto: "texto narrativo",
    palavras: ["texto narrativo", "narracao"],
    resposta:
      "O texto narrativo apresenta acontecimentos envolvendo personagens, em determinado tempo e espaço. Geralmente possui narrador, enredo e conflito.",
  },
  {
    assunto: "texto descritivo",
    palavras: ["texto descritivo", "descricao textual"],
    resposta:
      "O texto descritivo apresenta características de pessoas, lugares, objetos ou situações. Seu objetivo é construir uma imagem por meio de palavras.",
  },
  {
    assunto: "texto dissertativo",
    palavras: ["texto dissertativo", "dissertacao"],
    resposta:
      "O texto dissertativo desenvolve ideias sobre determinado assunto. Pode apresentar explicações ou defender um ponto de vista por meio de argumentos.",
  },
  {
    assunto: "texto dissertativo argumentativo",
    palavras: [
      "texto dissertativo argumentativo",
      "dissertativo argumentativo",
    ],
    resposta:
      "O texto dissertativo-argumentativo apresenta uma tese e argumentos para defendê-la. É o formato tradicional da redação do ENEM.",
  },
  {
    assunto: "texto expositivo",
    palavras: ["texto expositivo", "exposicao textual"],
    resposta:
      "O texto expositivo apresenta informações e explica um assunto de maneira organizada, sem necessariamente defender uma opinião. Exemplos: verbetes e textos didáticos.",
  },
  {
    assunto: "texto injuntivo",
    palavras: ["texto injuntivo", "injuncao"],
    resposta:
      "O texto injuntivo orienta o leitor a realizar uma ação. Exemplos: receitas, manuais de instrução e regras de jogos.",
  },
  {
    assunto: "noticia",
    palavras: ["noticia", "genero noticia"],
    resposta:
      "A notícia é um gênero jornalístico que informa sobre acontecimentos relevantes. Geralmente apresenta título, informações principais e detalhes do fato.",
  },
  {
    assunto: "reportagem",
    palavras: ["reportagem", "genero reportagem"],
    resposta:
      "A reportagem é um gênero jornalístico que aprofunda um assunto, apresentando informações, entrevistas, dados e diferentes perspectivas.",
  },
  {
    assunto: "cronica",
    palavras: ["cronica", "genero cronica"],
    resposta:
      "A crônica é um texto geralmente curto que aborda situações cotidianas, podendo apresentar humor, crítica, reflexão ou emoção.",
  },
  {
    assunto: "conto",
    palavras: ["conto", "genero conto"],
    resposta:
      "O conto é uma narrativa geralmente curta, com poucos personagens e um conflito central. Pode apresentar diferentes temas e finais.",
  },
  {
    assunto: "fabula",
    palavras: ["fabula", "genero fabula"],
    resposta:
      "A fábula é uma narrativa curta que frequentemente apresenta animais com características humanas e transmite uma moral ou ensinamento.",
  },
  {
    assunto: "artigo de opiniao",
    palavras: ["artigo de opiniao"],
    resposta:
      "O artigo de opinião apresenta o ponto de vista de um autor sobre um assunto. Utiliza argumentos para defender uma posição.",
  },
  {
    assunto: "carta aberta",
    palavras: ["carta aberta"],
    resposta:
      "A carta aberta é um gênero textual destinado ao público, utilizado para apresentar reivindicações, críticas, opiniões ou manifestações sobre um tema.",
  },

  // 273–287: INTERPRETAÇÃO E PRODUÇÃO TEXTUAL

  {
    assunto: "interpretacao de texto",
    palavras: ["interpretacao de texto", "interpretacao textual"],
    resposta:
      "Interpretar um texto é compreender suas informações, ideias, intenções e sentidos. É importante observar o contexto e as relações entre as partes.",
  },
  {
    assunto: "compreensao textual",
    palavras: ["compreensao textual", "compreensao de texto"],
    resposta:
      "Compreensão textual é identificar as informações apresentadas diretamente no texto, entendendo aquilo que o autor escreveu.",
  },
  {
    assunto: "inferencia",
    palavras: ["inferencia", "inferir"],
    resposta:
      "Inferência é chegar a uma conclusão a partir de pistas e informações presentes no texto, mesmo que ela não esteja escrita diretamente.",
  },
  {
    assunto: "ideia principal",
    palavras: ["ideia principal", "ideia central do texto"],
    resposta:
      "A ideia principal é a informação mais importante de um texto ou parágrafo. Ela representa o assunto central desenvolvido pelo autor.",
  },
  {
    assunto: "tema do texto",
    palavras: ["tema do texto", "tema textual"],
    resposta:
      "O tema é o assunto geral sobre o qual o texto trata. Para identificá-lo, observe as ideias que aparecem ao longo do texto.",
  },
  {
    assunto: "tese",
    palavras: ["tese", "tese da redacao"],
    resposta:
      "A tese é o posicionamento ou ponto de vista defendido pelo autor em um texto argumentativo.",
  },
  {
    assunto: "argumentacao",
    palavras: ["argumentacao", "argumentar"],
    resposta:
      "Argumentação é o uso de razões, exemplos, dados e explicações para defender uma opinião ou convencer o leitor.",
  },
  {
    assunto: "coesao textual",
    palavras: ["coesao textual", "coesao"],
    resposta:
      "Coesão textual é a ligação entre palavras, frases e parágrafos, garantindo continuidade e organização. São usados conectivos, pronomes e outras expressões.",
  },
  {
    assunto: "coerencia textual",
    palavras: ["coerencia textual", "coerencia"],
    resposta:
      "Coerência textual é a organização lógica das ideias de um texto. Um texto coerente apresenta informações que fazem sentido entre si.",
  },
  {
    assunto: "conectivos",
    palavras: ["conectivos", "conectores textuais"],
    resposta:
      "Conectivos são palavras ou expressões que ligam ideias e orações. Exemplos: portanto, porém, além disso, porque e entretanto.",
  },
  {
    assunto: "introducao da redacao",
    palavras: ["introducao da redacao", "introducao de uma redacao"],
    resposta:
      "A introdução apresenta o tema e contextualiza o assunto. Em textos argumentativos, geralmente também apresenta a tese que será defendida.",
  },
  {
    assunto: "desenvolvimento da redacao",
    palavras: ["desenvolvimento da redacao"],
    resposta:
      "O desenvolvimento apresenta os argumentos que sustentam a tese. Cada parágrafo deve desenvolver uma ideia com explicações, exemplos ou dados.",
  },
  {
    assunto: "conclusao da redacao",
    palavras: ["conclusao da redacao"],
    resposta:
      "A conclusão encerra o texto retomando a discussão. No modelo do ENEM, deve apresentar uma proposta de intervenção que respeite os direitos humanos.",
  },
  {
    assunto: "proposta de intervencao",
    palavras: ["proposta de intervencao", "intervencao do enem"],
    resposta:
      "A proposta de intervenção do ENEM apresenta uma solução para o problema discutido. Deve indicar ação, agente, meio ou modo, finalidade e detalhamento.",
  },
  {
    assunto: "repertorio sociocultural",
    palavras: ["repertorio sociocultural", "repertorio para redacao"],
    resposta:
      "Repertório sociocultural é o conhecimento utilizado para enriquecer a argumentação. Pode incluir referências históricas, culturais, científicas, filosóficas e literárias.",
  },

  // 288–297: LITERATURA BRASILEIRA E PORTUGUESA

  {
    assunto: "literatura",
    palavras: ["literatura", "o que e literatura"],
    resposta:
      "Literatura é uma forma de expressão artística que utiliza a linguagem para criar histórias, poemas e outras obras. Ela pode representar experiências humanas e questões sociais.",
  },
  {
    assunto: "quinhentismo",
    palavras: ["quinhentismo"],
    resposta:
      "O Quinhentismo é a manifestação literária do século XVI no Brasil, marcada por textos de informação sobre a terra e pela literatura de catequese.",
  },
  {
    assunto: "barroco",
    palavras: ["barroco"],
    resposta:
      "O Barroco apresenta contrastes, conflitos entre razão e fé, religiosidade e linguagem elaborada. No Brasil, Gregório de Matos e Padre Antônio Vieira são nomes importantes.",
  },
  {
    assunto: "arcadismo",
    palavras: ["arcadismo"],
    resposta:
      "O Arcadismo valoriza a simplicidade, a natureza e o equilíbrio. No Brasil, destacam-se Tomás Antônio Gonzaga e Cláudio Manuel da Costa.",
  },
  {
    assunto: "romantismo",
    palavras: ["romantismo"],
    resposta:
      "O Romantismo valoriza sentimentos, subjetividade, nacionalismo e idealização. Na literatura brasileira, José de Alencar e Gonçalves Dias são autores importantes.",
  },
  {
    assunto: "realismo",
    palavras: ["realismo"],
    resposta:
      "O Realismo procura representar a sociedade de maneira crítica, observando comportamentos e conflitos humanos. Machado de Assis é um dos principais autores brasileiros.",
  },
  {
    assunto: "naturalismo",
    palavras: ["naturalismo"],
    resposta:
      "O Naturalismo tem forte base científica e destaca a influência do ambiente, da hereditariedade e das condições sociais sobre o comportamento humano. Aluísio Azevedo é um autor importante.",
  },
  {
    assunto: "parnasianismo",
    palavras: ["parnasianismo"],
    resposta:
      "O Parnasianismo valoriza a forma, a precisão vocabular e a busca pela perfeição estética na poesia. Olavo Bilac é um dos principais representantes brasileiros.",
  },
  {
    assunto: "simbolismo",
    palavras: ["simbolismo"],
    resposta:
      "O Simbolismo valoriza musicalidade, subjetividade, espiritualidade e uso de símbolos. No Brasil, Cruz e Sousa e Alphonsus de Guimaraens são representantes importantes.",
  },
  {
    assunto: "modernismo",
    palavras: ["modernismo"],
    resposta:
      "O Modernismo brasileiro rompeu com padrões tradicionais e buscou novas formas de expressão. A Semana de Arte Moderna de 1922 foi um marco desse movimento.",
  },
];

const baseConhecimentoCompleta = [
  ...baseConhecimento,
  ...baseConhecimentoParte2,
  ...baseConhecimentoParte3,
];

// Minúsculas, sem pontuação e com espaços padronizados (mantém os acentos)
function limparTexto(texto) {
  return String(texto ?? "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function normalizarTexto(texto) {
  return limparTexto(texto).normalize("NFD").replace(/[̀-ͯ]/g, "");
}

// Procura o termo como palavra inteira (aceitando plural simples),
// para que "conto" não seja encontrado dentro de "encontro"
function contemTermo(texto, termo) {
  const padrao = termo
    .split(" ")
    .map((p) => {
      if (p.endsWith("cao")) return `${p.slice(0, -2)}(?:ao|oes)`;
      return p.length > 2 ? `${p}(?:s|es)?` : p;
    })
    .join(" ");

  return new RegExp(`(?:^| )${padrao}(?= |$)`).test(texto);
}

// Retorna o conteúdo cujo termo encontrado é o mais longo (mais específico)
function buscarMelhorTermo(texto, campo, preparar) {
  let melhor = null;
  let maiorTamanho = 0;

  for (const conteudo of baseConhecimentoCompleta) {
    for (const palavra of conteudo[campo] ?? []) {
      const termo = preparar(palavra);

      if (termo.length > maiorTamanho && contemTermo(texto, termo)) {
        melhor = conteudo;
        maiorTamanho = termo.length;
      }
    }
  }

  return melhor;
}

function identificarAssunto(mensagem) {
  // 1º: termos em que o acento muda o assunto (por quê / porquê)
  // 2º: busca geral, ignorando acentos
  return (
    buscarMelhorTermo(
      limparTexto(mensagem),
      "palavrasComAcento",
      limparTexto,
    ) ??
    buscarMelhorTermo(normalizarTexto(mensagem), "palavras", normalizarTexto)
  );
}

function buscarResposta(mensagem) {
  const assuntoEncontrado = identificarAssunto(mensagem);

  if (assuntoEncontrado) {
    return assuntoEncontrado.resposta;
  }

  return "Ainda não encontrei esse assunto na minha base de conhecimento. Tente perguntar sobre gramática, análise sintática, ortografia, interpretação de texto ou literatura!";
}

// Permite importar no Node.js sem causar erro no navegador
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    baseConhecimentoCompleta,
    identificarAssunto,
    buscarResposta,
  };
}
