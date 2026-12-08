/**
 * CATÁLOGO LITERÁRIO — LEONAN FREITAS
 * Edite este arquivo para adicionar novos poemas, contos, manuscritos ou obras.
 */

export const AUTHOR_PROFILE = {
  name: "Leonan Freitas",
  signature: "Leonan Freitas",
  headline: "Histórias entre o cotidiano, o drama e a fantasia.",
  manifesto:
    "Contos e poesia para ver o real de perto e, de repente, reparar no que ele tem de estranho e bonito.",
  email: "pedroleonan85@gmail.com",
  formspree: "https://formspree.io/f/xlgrajjb",
  socials: {
    instagram: {
      handle: "@leonanfreitas1",
      url: "https://www.instagram.com/leonanfreitas1/",
    },
    tiktok: {
      handle: "@leonanfreitas54",
      url: "https://www.tiktok.com/@leonanfreitas54",
    },
  },
  bio: [
    "Comecei a escrever para entender o que via. Continuo porque ainda há coisas que só aparecem quando tento dizê-las.",
    "Às vezes invento o que não existe para falar do que existe. A fantasia é outra maneira de olhar para o real.",
    "Nos contos, isso ganha forma de história. Na poesia, permanece no intervalo, entre uma coisa e outra.",
    "Não escrevo para fechar sentidos. Escrevo para continuar atento ao que ainda não tem nome.",
  ],
};

export const AUDIO_TRACKS = {
  rain: {
    label: "Chuva",
    src: "assets/audio/chuva.mp3",
  },
  piano: {
    label: "Piano",
    src: "assets/audio/piano.mp3",
  },
  night: {
    label: "Noite",
    src: "assets/audio/noite.mp3",
  },
};

export const PUBLISHED_BOOK = {
  id: "a-profecia-do-herdeiro",
  title: "A Profecia do Herdeiro",
  tagline:
    "Entre anjos e demônios, dois irmãos carregam um destino que nunca escolheram.",
  synopsis:
    "Quando o feitiço que os escondia se rompe aos dezoito anos, os gêmeos Peter e James são arrancados de uma vida comum e lançados em lados opostos de uma guerra esquecida por Deus. Enquanto James é arrastado para a última fortaleza dos anjos, Peter — declarado pelo próprio destino um erro no tecido do universo — precisa sobreviver a dimensões de magia antiga, monstros mitológicos e demônios armado apenas com humor ácido e um poder que nunca deveria ter despertado.",
  pages: 324,
  rating: "5/5 na Amazon",
  buyUrl: "https://flyve.com.br/840/a-profecia-do-herdeiro",
  amazonUrl: "https://a.co/d/dOlObOK",
  universeRoute: "universo",
  reviews: [
    {
      quote: "Leitura bem fluida e uma narrativa com gosto de quero mais!",
      author: "Leonardo Victor",
    },
    {
      quote:
        "Tem um enredo muito envolvente e um universo bastante criativo. Indico muito!",
      author: "Lili Ricthelle",
    },
    {
      quote:
        "Uma leitura impactante, divertida e viciante. Para os apaixonados por uma fantasia que faz você se sentir dentro do universo do livro.",
      author: "Nic",
    },
  ],
};

export const UNIVERSES = [
  {
    id: "ordem-guardioes",
    tag: "Universo Publicado",
    title: "A Ordem dos Guardiões",
    description:
      "O mundo de A Profecia do Herdeiro integrado diretamente ao gabinete: leitura da degustação, Atlas da Ordem, Arquivo com Linha do Tempo e Bestiário, e a Iniciação interativa.",
    linkLabel: "Conhecer o universo",
    route: "universo",
  },
  {
    id: "frestas-cotidiano",
    tag: "Contos & Realismo",
    title: "Frestas do Cotidiano",
    description:
      "Narrativas centradas na memória doméstica, na passagem das horas e nos objetos que permanecem depois que as pessoas partem.",
    linkLabel: "Explorar contos",
    route: "contos",
  },
  {
    id: "projetos-futuros",
    tag: "Em Escrita",
    title: "Próximas Obras & Manuscritos",
    description:
      "Novos projetos em desenvolvimento — incluindo novas narrativas longas, histórias com caminhos alternativos e cadernos de rascunhos.",
    linkLabel: "Ver Arquivo Perdido",
    route: "arquivo",
  },
];

export const POEMS = [
  {
    id: "palavras-que-chovem",
    title: "Palavras que Chovem",
    form: "Verso Livre",
    bgMode: "rain",
    note: "O impasse entre a espera e o salto.",
    stanzas: `Devo adiar o destino inevitável?
Ou, a mim mesmo absorto,
Alcançar o confortável,
Abraçando o desconforto?`,
    connections: {
      sameMood: {
        type: "story",
        id: "a-cadeira-ainda-esta-de-pe",
        label: "Conto: A cadeira ainda está de pé",
      },
      contrast: {
        type: "poem",
        id: "para-isabela",
        label: "Poema: Tarde de Arrebol",
      },
    },
  },
  {
    id: "soneto-das-noites",
    title: "Soneto das Noites Inacabadas",
    form: "Soneto",
    bgMode: "stars",
    note: "Sobre aquilo que insiste em sobreviver ao fim.",
    stanzas: `As noites hoje em dia são mais tristes,
E os longos dias são bem mais cansados,
Esconde-se uma sombra pelos prados
Fugindo desta mesma luz que vistes.

Porém há noites que não são tão tristes,
De tantos dias bem mais agitados,
De versos sempre mais inacabados,
Restos daquele mesmo amor que vistes.

Nasceu tal como em nós nasce o poder,
Invólucro do que convém pensar
E não daquilo que precisa ser.

Fadado era por fim a fracassar,
Desnudado de quem recusa crer
Que poderia o próprio amor falhar.`,
    connections: {
      sameMood: {
        type: "poem",
        id: "engrenagem",
        label: "Poema: Cronômetro sobre a Mesa",
      },
      contrast: {
        type: "poem",
        id: "cancao-de-ninar",
        label: "Canção: Dorme, Doce Coração",
      },
    },
  },
  {
    id: "cancao-de-ninar",
    title: "Dorme, Doce Coração",
    form: "Canção",
    bgMode: "nebula",
    note: "Variação lírica inspirada em Cradle Song.",
    stanzas: `Dorme, doce coração,
Noite dá-te abrigo;
Deixa o pranto aqui sentar
Para estar contigo.

Sobre o rosto, sonhos vêm,
Risos a nascer;
São segredos de criança
Que hão de florescer.

Dorme e não tenhas temor,
Chão de escuridão;
Quando o peito despertar,
Nasce outra estação.`,
    connections: {
      sameMood: {
        type: "poem",
        id: "para-isabela",
        label: "Poema: Tarde de Arrebol",
      },
      contrast: {
        type: "story",
        id: "seis-e-quarenta-e-cinco",
        label: "Conto: Seis e quarenta e cinco",
      },
    },
  },
  {
    id: "para-isabela",
    title: "Tarde de Arrebol",
    form: "Verso Livre",
    bgMode: "nebula",
    note: "Onde o olhar pousa sem pressa.",
    stanzas: `Há tardes que entram sem alarde,
mudando a cor do que se vê,
e o dia passa, mas nem arde,
quando meu olhar pousa em você.

Nos teus cabelos, filigrana,
há qualquer coisa de arrebol:
um tom de fênix soberana
que acende a tarde feito sol.

Tens olhos de mar, um anzol
na linha limpa dessa face,
onde o pensar enfim renasce
sem pressa alguma de chegar.

És Isa e bela – sem intriga
nem vício de rima ou canção,
mas porque há graça que se abriga
no que não pede explicação.

Não trago versos de novela,
nem o exagero de quem mente,
vendo como é natural
ser Isabela, exatamente.`,
    connections: {
      sameMood: {
        type: "poem",
        id: "cancao-de-ninar",
        label: "Canção: Dorme, Doce Coração",
      },
      contrast: {
        type: "poem",
        id: "soneto-das-noites",
        label: "Soneto das Noites Inacabadas",
      },
    },
  },
  {
    id: "pulso-e-fenda",
    title: "O Pulso é o Norte",
    form: "Verso Livre",
    bgMode: "embers",
    note: "Travessia depois da fenda.",
    stanzas: `Viu a flor rasgar o baço,
Firme em meio ao dia mudo.
Sentiu o broto em seu passo,
E se achou no centro de tudo.

Cansou da mágoa retida,
Fez do peito a sua morada.
Ouviu o mar, sentiu a vida,
E sorriu por quase nada.

Sendo vulto, homem louco,
Mas sereno em sua fenda,
Vê na luz, de pouco em pouco,
O amanhã que se desvenda.

Pois a dor já não é corte,
Nem o peso é contundente,
O pulso agora é o norte,
E a dança segue pela frente.`,
    connections: {
      sameMood: {
        type: "poem",
        id: "para-isabela",
        label: "Poema: Tarde de Arrebol",
      },
      contrast: {
        type: "poem",
        id: "engrenagem",
        label: "Poema: Cronômetro sobre a Mesa",
      },
    },
  },
  {
    id: "engrenagem",
    title: "Cronômetro sobre a Mesa",
    form: "Verso Livre",
    bgMode: "embers",
    note: "Sobre a escassez das horas e o sono assaltado.",
    stanzas: `O corpo acorda em sobressalto,
Nesta engrenagem que não escolhi.
E pelo tempo, breve e incauto,
Nem pensei e nem senti.

Até meu pranto hoje veio contado,
Com o cronômetro sobre a mesa.
Meu pai dizia: "está guardado,
O tempo da dor e da beleza".

Mas ele não disse da escassez,
De ter só um hiato pra chorar.
Morro um pouco, em cada vez,
Que a morte não pode me demorar.

Mutilo o sono, assalto o descanso,
No pouco que a noite me cedeu.
É nesse trunfo, nesse balanço,
Que o resto de mim enfim se faz meu.

E no fim do trilho, sem o alento,
Do tempo que nunca sequer gastei,
Digo ao vácuo o meu pensamento:
"Não tenho o tempo que tanto esperei".`,
    connections: {
      sameMood: {
        type: "story",
        id: "seis-e-quarenta-e-cinco",
        label: "Conto: Seis e quarenta e cinco",
      },
      contrast: {
        type: "poem",
        id: "pulso-e-fenda",
        label: "Poema: O Pulso é o Norte",
      },
    },
  },

  /* -------------------------------------------------------------------------
     TRIOLET — Remova os sinais de comentário quando quiser publicá-lo
     -------------------------------------------------------------------------
  ,{
    id: "triolet-do-nabo",
    title: "Triolet Verdejante",
    form: "Triolet",
    bgMode: "stars",
    note: "Exercício em forma fixa.",
    stanzas: `Grelo tenro, verdejante,
Dá vontade de provar.
É do nabo o mais picante,
Grelo tenro, verdejante.
Tem um jeito provocante,
Que me faz até corar.
Grelo tenro, verdejante,
Dá vontade de provar.`,
    connections: {
      sameMood: { type: "poem", id: "para-isabela", label: "Poema: Tarde de Arrebol" },
      contrast: { type: "poem", id: "soneto-das-noites", label: "Soneto das Noites Inacabadas" }
    }
  }
  */
];

export const STORIES = [
  {
    id: "a-cadeira-ainda-esta-de-pe",
    title: "A cadeira ainda está de pé",
    subtitle:
      "Um piano fechado, uma fotografia que nunca termina e a chuva na calha.",
    bgMode: "rain",
    contentWarning:
      "Nota de leitura: aborda memória familiar, luto e finitude.",
    excerpt:
      "Você não veio. Pelo menos foi o que pensei quando ouvi o clique e a sala ficou quieta. Esperei que alguma coisa viesse depois, um barulho maior, um susto, mas só ouvi a chuva na calha.",
    paragraphs: [
      "Você não veio. Pelo menos foi o que pensei quando ouvi o clique e a sala ficou quieta. Esperei que alguma coisa viesse depois, um barulho maior, um susto, mas só ouvi a chuva na calha. A primeira coisa de que me lembrei foi minha mãe no último Natal, na porta, com a câmera nas mãos. Ela dizia que ninguém sabia mais ficar parado para uma fotografia, que antigamente era preciso esperar, que as pessoas tinham mais paciência para essas coisas. Meu tio estava atrás dela, alguém tinha deixado uma taça em cima do muro e eu me lembro de ter pensado que ia cair, embora não tenha caído, pelo menos não naquela hora. Minha mãe chamou meu nome. Eu devia estar olhando para algum lugar, porque ela chamou outra vez.",
      "Você teria gostado dela. Não sei se chegou a conhecê-la, talvez tenha passado pela nossa casa quando eu era pequeno, mas essas coisas são difíceis de saber, porque a gente nunca presta atenção em quem entra e sai enquanto a casa ainda está cheia. Minha mãe não gostava de fotografias tremidas. Dizia que era desperdício de filme, e eu achava graça porque ela mesma nunca conseguia segurar a câmera sem tremer um pouco. Naquele Natal, porém, não sei se chegou a tirar a fotografia. Lembro da câmera, da porta e de ela chamando meu nome, mas não lembro de ter ouvido o botão. Talvez alguém tenha respondido por mim. Havia muita gente, e a mesa estava cheia, e acho que meu pai ainda estava sentado no lugar de sempre, embora já tivesse morrido fazia alguns anos. Não, meu pai não estava. Era o lugar dele que continuava lá.",
      "Meu pai tinha um piano na sala. Era de madeira escura, muito pesado, e ocupava um espaço grande demais para uma coisa que quase nunca fazia barulho. Eu queria aprender a tocar, mas ele dizia que primeiro era preciso ter paciência, depois dizia que me ensinaria nas férias, depois as férias acabavam e a tampa continuava fechada. Havia um pano sobre as teclas, e eu gostava de passar a mão nele quando ninguém estava olhando. O cheiro do verniz era forte, sobretudo nas tardes quentes, e a madeira tinha pequenas marcas perto das pernas, feitas talvez quando o trouxeram para dentro de casa. Eu perguntava se podia abrir. Meu pai dizia que não era hora. Nunca era hora. Acho que ele não sabia tocar tão bem quanto eu imaginava, porque uma vez o ouvi errar uma nota e ele parou imediatamente, olhou para o corredor e fechou a tampa.",
      "Nunca aprendi. Meu pai morreu antes de me ensinar, e o piano ficou na sala por alguns anos, até que minha mãe decidiu que era melhor cobri-lo por inteiro. Eu não me lembro de quem o levou embora. Talvez tenham vendido. Havia um homem que veio medir alguma coisa, e minha mãe conversou com ele perto da janela, mas não me lembro se era o piano ou o armário. O armário também era pesado. Na última vez que passei por aquela casa, a sala parecia maior, e a janela não abria direito. Fiquei pensando que meu pai teria reclamado da janela, que era preciso empurrar um pouco para cima antes de puxar, e minha mãe sempre esquecia, apesar de morar ali havia tantos anos.",
      "A cadeira na calçada ainda está de pé. É branca, de plástico, com uma das pernas um pouco torta. Alguém a deixou em frente à casa da esquina, não sei quando, e passei a reparar nela todos os dias. Acho que o dia só acaba quando aquela cadeira cai. Não sei de onde tirei isso. Na terça-feira estava de pé, na quinta também, ou talvez tenha sido quarta, e ontem pensei que o dia tinha virado porque a sombra dela já não estava no mesmo lugar, mas a cadeira continuava lá. Minha mãe costumava dizer que eu inventava dificuldades para não fazer o que precisava. Eu respondia que as coisas tinham seu tempo. Ela ria e ia até a porta me chamar, porque eu estava sempre em algum lugar onde não devia.",
      "Na segunda-feira pensei em telefonar. Foi na segunda, não, na quarta-feira, porque choveu antes do almoço e eu estava olhando pela janela, vendo a água escorrer pelo vidro. O telefone estava perto da cama. Eu podia ter pegado, podia ter dito alguma coisa, mas fiquei pensando no que dizer depois de tanto tempo. Minha mãe não gostava quando eu demorava a atender, embora ela mesma às vezes deixasse o telefone tocar até parar, porque estava ocupada com alguma coisa na cozinha. Eu poderia ter falado do café. Ela sempre perguntava se eu estava comendo direito, e eu dizia que sim, mesmo quando não estava, porque não havia nada que ela pudesse fazer a respeito. Ainda guardo uma xícara que era dela. Tem uma pequena flor azul perto da alça, já quase apagada, e uma rachadura que começa na borda e desce até a metade. Não uso. Fica no armário, atrás das outras, e toda vez que procuro uma xícara acabo encontrando aquela primeiro.",
      "Acho que meu pai tocava uma música aos domingos. Não sei se era sempre a mesma, mas lembro de uma melodia que começava devagar e que parecia não querer chegar a lugar algum. Eu ficava no corredor, escutando, porque ele não gostava que eu entrasse quando estava tocando. Talvez não fosse meu pai. Talvez fosse um homem que morava na casa ao lado e que também tinha um piano, mas não havia outra casa com piano naquela rua. O som vinha de dentro da nossa sala. Isso eu sei. Minha mãe às vezes cantava junto, mas não sabia a letra, inventava pedaços e ria quando percebia que tinha errado. Acho que foi ela quem me ensinou a rir de música errada. Ou foi meu pai. Não importa, a voz dela era mais alta.",
      "A cadeira caiu ontem. Não, ainda está de pé. Vi um homem passando com uma sacola de pão, ele esbarrou no encosto e segurou a cadeira antes que caísse. O pão estava quente, dava para sentir o cheiro do outro lado da rua. Era cedo, mas achei que já fosse tarde, porque a luz tinha mudado, e havia uma folha presa na grade da casa da esquina, uma folha grande, dessas que caem depois da chuva. Pensei que o dia tinha virado. A cadeira não caiu. Talvez fosse outro dia. Naquele tempo, quando eu era pequeno, havia uma cadeira igual no quintal, e minha mãe colocava roupas dobradas sobre ela enquanto estendia as outras no varal. Eu costumava sentar no chão e olhar para as formigas que entravam por uma rachadura perto do tanque. Uma vez joguei água nelas. Minha mãe brigou comigo. Depois me deu um pedaço de bolo.",
      "E agora estou tocando.",
      "Não sei de onde vem a música. Não sei como as mãos sabem o caminho, encontram uma tecla depois da outra, e eu nunca aprendi, você sabe que nunca aprendi, meu pai não me ensinou, a tampa estava fechada e eu tinha medo de abrir, mas agora está tudo aberto, o pano no chão, as teclas brancas, as pretas, quantas são? Pai, qual era mesmo o nome daquela música? Você não me disse. Ou disse e eu não escutei, estava no corredor, mãe, ele está tocando outra vez, vem ouvir, não, espera, não fecha a tampa ainda.",
      "A música não para. É muito fácil. Eu pensei que fosse difícil, que fosse preciso saber onde colocar cada dedo, mas os dedos já sabem, e são os mesmos de quando eu não alcançava o banco, pequenos, com as unhas sujas de terra, e agora alcançam tudo. O som entra pela casa e a casa não acaba, vai até o quintal, passa pelo tanque, chega à rua, onde a cadeira ainda está de pé, e um homem compra pão, talvez seja o mesmo homem, talvez seja meu pai, que nunca gostou de pão frio. Mãe, corta outro pedaço, o de antes era pequeno, não, grande demais, você sempre cortava grande demais e fingia que não sabia por quê. Está rindo. Você está rindo na cozinha? Não consigo ver, mas ouço a colher na xícara e aquela batida duas vezes na borda, duas, sempre duas.",
      "Minha mãe está na porta. Estava na porta naquele Natal, com a câmera, e agora está outra vez, mas não é a mesma porta, porque aquela tinha uma rachadura perto da fechadura e esta não tem, ou talvez seja a luz que não deixa ver. Ela chama meu nome. Eu estou olhando, mãe, desta vez estou olhando. Não precisa chamar outra vez. O que você quer fotografar? A sala? O piano? Meu pai está ali, não está? Está sentado perto da janela, com uma das mãos no joelho, olhando para alguma coisa que só ele vê. Eu queria perguntar se era aquela música dos domingos, mas as palavras não chegam até a boca, ficam no meio da sala, junto com a poeira, e a poeira sobe, desce, sobe outra vez, como se estivesse procurando onde pousar.",
      "Você também está aqui. Não sei desde quando. Não vi você entrar. A porta ficou aberta e ninguém precisou fechá-la. A cadeira, a xícara, a janela que não abre, tudo parece estar no lugar certo, embora eu saiba que não estão todos no mesmo lugar, porque a casa era menor quando eu era pequeno e o quintal ficava mais perto. A tarde também era maior. Lembro de uma tarde em que fiquei deitado no chão, olhando o teto, e minha mãe veio me perguntar se eu estava doente. Eu disse que não, que estava olhando uma mancha de umidade que parecia um mapa. Ela perguntou de que lugar. Eu disse que não sabia. Ela sentou ao meu lado e ficou olhando também. Talvez tenha visto um país. Talvez tenha visto o mesmo que eu. Nunca perguntei.",
      "O piano continua e agora a música parece vir de muito longe, de antes da casa, antes da rua, antes de eu ter um nome que alguém pudesse chamar. Que coisa bonita, meu Deus, que coisa bonita, e não sei por que estou chorando, não há nada de triste nessa música, pai, não há, escuta, é aquela, é a que você tocava quando chovia e a bacia ficava perto da sala, a bacia azul, não era azul, era de alumínio, mãe, você lembra? A água caía dentro dela e eu contava as gotas, uma, duas, três, perdia a conta e começava de novo, porque eram muitas, tantas que não cabiam no número, e agora também não cabem, não há número para isso, nem para o tempo, nem para a tarde que não termina, nem para o que existe depois de uma tarde.",
      "A cadeira ainda está de pé. Alguém passou com o pão, alguém passou com o bolo, quem era? A rua está vazia agora, mas não está escura. O dia virou, eu acho, embora a cadeira não tenha caído, e isso não faz sentido, não precisa fazer, pois não? Você conhece essas coisas. Você conhece todas as coisas que não terminam quando deveriam. Minha mãe está com a câmera. Não se mexe, mãe, estou aqui, estou olhando, só mais um pouco, deixa eu terminar a música, deixa eu chegar ao fim desta parte, mas não sei onde fica o fim, talvez seja aquela tecla, não, a outra, a que meu pai nunca me deixou tocar. Agora posso. Agora posso tocar todas.",
      "A câmera está levantada. Minha mãe demora. Ela sempre demora um pouco antes de tirar fotografias, ajeita o cabelo, olha para a luz, diz para a gente chegar mais perto. Eu estou perto, mãe. Não precisa esperar. O que há atrás dela? A porta está cheia de luz, mas não é a luz da rua, é o pequeno clarão que vem antes de uma fotografia, aquele instante em que tudo fica branco e a gente deixa de saber onde termina uma coisa e começa a outra. O dedo dela aperta o botão. Um estalo. E o flash abre, tão breve, tão bonito, um oi que não precisa de voz.",
      "Você chegou, então.",
      "Eu sabia que viria. Só não sabia que seria assim, que minha mãe estaria junto, que a música continuaria tocando depois que eu parasse de ouvir, que o Natal ainda estaria ali, que haveria uma cadeira na calçada e alguém passando com pão quente, que meu pai teria deixado a tampa aberta, que eu teria aprendido afinal. A fotografia saiu? Mãe, saiu? Mostra para mim. Não, espera, não precisa, eu sei como ficou, estou nela, não estou? Estou na porta também, atrás de você, e na sala, e no quintal, e naquele dia em que fiquei olhando a mancha do teto, e na tarde em que meu pai fechou o piano, e na outra em que já não fechou, e em todas as manhãs em que você me chamou e eu disse já vou, já vou, só mais um pouco, mãe, só mais um pouco.",
      "A gaveta está aberta. Eu me lembro de tê-la fechado. Ou ainda não fechei. O clique foi antes da chuva? A chuva começou depois? Há um instante em que tudo se encontra, o piano e a porta, a cadeira e o Natal, a xícara com a flor azul, as mãos da minha mãe segurando a câmera, meu pai pedindo que eu não toque, mas eu estou tocando, escuta, estou, e não há mais nada fechado. Tirei (ou tiro?) então a arma da gaveta. Ah, como eu queria que ela tivesse falhado.",
    ],
    connections: {
      sameMood: {
        type: "story",
        id: "seis-e-quarenta-e-cinco",
        label: "Conto: Seis e quarenta e cinco",
      },
      contrast: {
        type: "poem",
        id: "pulso-e-fenda",
        label: "Poema: O Pulso é o Norte",
      },
    },
  },
  {
    id: "seis-e-quarenta-e-cinco",
    title: "Seis e quarenta e cinco",
    subtitle:
      "Quinze minutos antes do despertador, o homem da vassoura e as folhas da mangueira.",
    bgMode: "stars",
    contentWarning: "",
    excerpt:
      "Acordei às seis e quarenta e cinco. O despertador ia apitar às sete. Quinze minutos pouca diferença fazem. Não faço nada de útil com eles. Só não gosto que um eletrônico me diga quando acordar.",
    paragraphs: [
      "Acordei às seis e quarenta e cinco. O despertador ia apitar às sete. Quinze minutos pouca diferença fazem. Não faço nada de útil com eles. Só não gosto que um eletrônico me diga quando acordar. Há quem considere a manhã séria demais para desperdiçar. Azar.",
      "Olhei o teto. Uma mancha pequena tomava a borda da lâmpada desligada. A luz do sol a denunciava. Quero café. O pão acabou. Tenho ovos, mas de que me servem sem pão? Apenas café, descendo pela garganta, amargo e preto. Ótimo. Mais uma louça para a pia.",
      "Céu nublado. Gosto. Calor que espera, brilho existente, mas diminuto. Na rua, um homem varre a calçada. Já o vi outras vezes. Não sei o nome dele. Talvez nem seja necessário saber, porque há pessoas que entram na nossa vida pela repetição e permanecem nela sem que precisemos fazer nada a respeito. Se um dia me mostrassem uma fotografia dele, diria que o conheço. Não saberia dizer quem é. Talvez seja assim que conhecemos a maioria das pessoas, por uma espécie de familiaridade que não chega a ser memória, ou melhor, uma memória que não chega a ser familiar. Reconhecemos o movimento de alguém, a maneira como segura um objeto, o lugar que ocupa na paisagem, mas não a pessoa. A pessoa fica escondida atrás de tudo isso. Nesse quesito me porto com excelência. Ando sempre bem escondido. Sem ter certeza nem de mim ultimamente.",
      "O homem continua varrendo. Talvez as árvores tenham alguma consideração por nós, e seja justamente por isso que continuam deixando cair as folhas, para que alguém tenha mais a fazer pela manhã do que bisbilhotar a vida dos vizinhos. Não vejo mal nenhum nisso. Se não fosse para olhar uns para os outros, não sei para que serviriam as janelas. Além de deixar entrar mosquitos. Um cachorro latiu do outro lado da rua. Não gosto de cachorros atrás de portões. Nunca sei se estão protegendo a casa ou se simplesmente não sabem para onde ir. Para eles a diferença não deve ser grande. O homem nem levantou a cabeça. Ele também me conhece, imagino. Ou pelo menos me reconhece. Talvez saiba que moro naquela casa de portão escuro, que costumo passar pela manhã, que raramente carrego alguma coisa nas mãos. Não seria difícil inventar uma vida para mim. Basta observar algumas repetições. Já me vejo na cabeça dele como alguém que acorda cedo, compra pão e não tem muito o que fazer. Não é uma descrição injusta. Eu poderia apresentar algumas ressalvas. Mas que graça tem imaginar o que já se conhece?",
      "Pão. A padaria. O pão ainda está quente. Uma das poucas coisas que justificam sair de casa tão cedo. A moça do balcão pergunta se desejo mais alguma coisa. Digo que não. Arroz. Só me ocorre quando já estou voltando, com o saco de pão debaixo do braço e uma mão livre que poderia muito bem estar segurando um pacote de arroz. Uma estupidez esquecer justamente aquilo que não se pode substituir por outra coisa no café da manhã. Mas o arroz não é para o café da manhã, naturalmente. Talvez seja por isso que não lembrei. A moça tinha um pequeno corte no dedo, perto da unha. Não sei por que reparei nisso. Talvez porque estivesse procurando alguma coisa para olhar enquanto ela esperava a resposta. Ou porque os dedos sejam uma das poucas partes do corpo que parecem sempre ocupadas. As mãos de minha mãe, por exemplo. Não me lembro de como eram. É estranho. Lembro de coisas muito menos importantes. Uma toalha estampada. O barulho de uma gaveta. Um copo que tinha uma rachadura na borda. Mas não das mãos. O pão está perdendo o calor.",
      "O homem já não está na calçada quando passo novamente. Deixou as folhas reunidas junto ao poste. Uma pequena montanha que o vento ainda não teve tempo de desfazer. Não sei por que me pareceu que havia terminado seu trabalho, embora seja evidente que não. Amanhã haverá outras. Talvez as mesmas. E ele voltará a empurrá-las para o mesmo lugar.",
      "O café esfriou. Não há muita graça em beber café frio. Há quem goste. Assim como há quem goste de cerveja quente, de dormir com as janelas abertas, de conversar ao telefone enquanto caminha pela rua. Não entendo algumas preferências. Também não tenho grandes motivos para exigir que entendam as minhas. O pão, pelo menos, continua quente. O arroz, não. Quer dizer, o arroz continua faltando. Há uma mosca na cozinha. De onde veio, se a janela estava fechada? Ou talvez não estivesse. Nunca presto atenção nessas coisas e depois me surpreendo quando alguma coisa entra. Minha casa não é particularmente interessante. Para uma mosca, talvez. Migalhas atrás do fogão. Um pouco de água junto à pia. O fundo de uma xícara. Preciso lavar a louça.",
      "O arroz continua faltando. Agora será necessário sair outra vez. Talvez nem seja tão ruim. O céu permanece nublado. Não há nenhuma razão para ficar dentro de casa quando se pode andar um pouco. Quem sabe o homem ainda esteja por lá. Talvez tenha voltado para dentro. Talvez esteja tomando café. Talvez também tenha esquecido alguma coisa no mercado.",
      "As folhas já não estavam junto ao poste. O vento, provavelmente. Ou alguém as recolheu. Não vejo quem teria interesse em recolher folhas alheias, a menos que também tivesse uma calçada para varrer. Perto da mangueira. A vassoura no mesmo movimento de antes. Não sei se havia terminado a primeira calçada e começado outra, ou se simplesmente não tinha reparado naquelas folhas até então. Satisfação, talvez. Palavra exagerada para alguém que apenas confirma que um desconhecido continua no mesmo lugar. Não o cumprimentei. Talvez ele estivesse concentrado. Ou talvez eu não quisesse descobrir se me reconhecia. Há uma vantagem considerável em permanecer conhecido apenas de vista. Podemos imaginar quase tudo uns sobre os outros. Raramente precisamos corrigir alguma coisa.",
      "Uma vez, quando era pequeno, pensei que todos os vizinhos se conheciam pelo nome. Não sei de onde tirei essa certeza. Talvez porque os adultos sempre parecessem saber quem era filho de quem, quem havia se mudado, quem estava devendo dinheiro a alguém. As crianças têm uma maneira curiosa de acreditar que o mundo inteiro se conhece. Talvez porque ainda não tenham aprendido quantas pessoas cabem numa cidade.",
      "Arroz. Corredor do fundo, perto do feijão. Não sei por que essas coisas costumam ficar juntas. Talvez porque uma não tenha muita graça sem a outra. Embora eu conheça quem coma arroz sozinho e considere uma refeição completa. Tristeza. Mas não me cabe julgar. A moça do caixa. Encontrou tudo? Disse que sim. Pergunta curiosa. Nunca encontramos tudo. Apenas aquilo que lembramos de procurar. E mesmo assim nem sempre. Troco. Bom dia. Respondi da mesma maneira. O dia não tinha feito nada particularmente bom por mim. Também não é culpa dele. Uma criança perto da porta. Segurando um pacote de biscoitos contra o peito. Não sei por que crianças seguram as coisas dessa maneira. Como se alguém fosse tirá-las dali. Talvez alguém fosse mesmo. O pacote parecia maior do que as mãos que o seguravam. Também já fui pequeno, naturalmente. Não me lembro de ter sido tão pequeno assim. Na saída, o céu continuava nublado. Gosto disso. Já disse, mas gosto mesmo.",
      "A xícara, na pia. Onde mais estaria? Que feia ela fica com essa mancha de café seco. Vai ser chato de lavar. Coisas secas geralmente são. O arroz foi para o armário, junto ao feijão. O pão já não está tão quente quanto antes. Não havia muito mais a fazer naquela manhã, embora ainda fosse cedo. O despertador já não servia para coisa alguma. O homem teria terminado seu trabalho? Lavado alguma louça? Gostava de café ou preferia chá? Não sei por que me ocorreu perguntar isso a respeito dele. Talvez porque nunca tenha visto alguém varrer uma calçada tomando chá. Mas também nunca vi alguém varrer uma calçada tomando café. Não sei de onde tirei essa associação.",
      "A louça continua na pia. A mosca também. Embora já não seja a mesma. Suponho que moscas não vivam tanto. Ou talvez seja sempre a mesma e eu não tenha reparado. Detergente novo. Mudaram a embalagem. Parece menor. O preço é the mesmo. Essas coisas me irritam mais do que deveriam. Não é pelo dinheiro, ou talvez seja. Mas não gosto que mudem alguma coisa e esperem que ninguém perceba. A embalagem antiga tinha um desenho de limão. A nova tem um desenho de limão também, mas menor. Não sei por que me interessa isso. A casa ao lado está com as janelas abertas há alguns dias. O homem não apareceu novamente. Talvez esteja doente. Ou viajado. As pessoas viajam. Não sei se ele viajava. Nunca o vi com malas. Nunca o vi com nada, na verdade, além da vassoura.",
      "Como é difícil pensar quando se quer pensar. Não é uma paz estar em branco como os outros dizem. Às vezes acho que são imbecis. Ficam olhando para o nada e chamam isso de descanso, como se não houvesse nada para pensar. Há sempre alguma coisa. O barulho da geladeira, por exemplo. Preciso descongelá-la. Ou comprar outra. Não, comprar outra seria um absurdo. A geladeira funciona. Só faz barulho. As pessoas também fazem barulho e ninguém pensa em trocá-las por isso.",
      "Choveu durante a noite. Não muita coisa. O suficiente para molhar a roupa que deixei no varal. Deveria ter recolhido antes de dormir. Parecia que ainda demoraria. Depois esqueci. Recolhi quase tudo pela manhã, menos a camisa azul, que continua pendurada e não seca nunca. Não sei de que tecido é. Provavelmente algum desses que inventaram para facilitar a vida e acabaram dificultando. As folhas estão amontoadas junto ao poste, agora grudadas umas nas outras. A chuva não deve ter feito bem à vassoura. Também não deve ter feito bem à roupa, mas essa já está dentro de casa. A camisa azul continua no varal. Talvez eu devesse comprar outra. Ou aprender a lavar roupa direito. Não sei.",
      "O homem morreu. Alguém comentou na fila. Não sei quem. Talvez uma vizinha. Tinha uma filha, parece. Veio de outra cidade. Cuidar das coisas. Não sei que coisas seriam essas. Uma casa. Os móveis. As contas. Talvez a vassoura. É estranho pensar que uma pessoa pode deixar uma vassoura para trás. Mas não há nada de estranho nisso. Todo mundo deixa alguma coisa. Uma vez, quando meu avô morreu, encontrei uma caixa de fósforos no bolso do casaco dele. Quase cheia. Ele não fumava. Talvez acendesse velas. Ou o fogão. Nunca soube. Preciso trocar a lâmpada da cozinha. Essa já pisca há semanas. Um dia ainda vou esquecer que está acesa e pensar que há alguém entrando pela janela. Não que haja alguém que pudesse entrar. A janela é pequena. A filha do homem talvez venda a casa. Ou fique. Não sei por que costuma acontecer nessas situações. Sei que a casa ao lado tem uma mangueira no quintal. A vassoura estava sempre encostada na parede. Agora não está mais. Ou está. Não passei para ver.",
      "Fui fazer uns exames. Jejum desde a noite anterior, uma coisa bastante desagradável, principalmente quando se acorda cedo e sabe que não pode tomar café. Água pode. Pelo menos isso. Que banheiro imundo este aqui. Sempre me surpreendem os banheiros, por quê? Decerto o de um hospital deveria ser limpo, hospitais devem ser limpos, mas ainda são usados por pessoas, e estas são sujas. A torneira pinga. O espelho tem uma mancha na altura da boca, parece pasta de dentes, ou talvez não seja, não quero saber. Uma senhora perguntou onde ficava a coleta de sangue. Não sei, senhora, também estou procurando. O exame demorou pouco. A fome, não. Passei na lanchonete da esquina e comi um cachorro-quente. Dois, na verdade. Depois de tantas horas sem comer, parece justo. Mostarda demais. Sempre colocam mostarda demais. Não entendo por que oferecem alguma coisa ao cliente e depois fazem exatamente o contrário do que ele gostaria. O resultado fica pronto no fim da semana. Acho que era isso que disseram.",
      "A lâmpada da cozinha finalmente queimou. Ficou piscando durante alguns segundos e depois apagou. Não gosto de ficar no escuro, embora durma com tudo apagado, o que demonstra que não sei muito bem do que tenho medo. Comprei outra no mercado, mas era mais fria, dessas luzes brancas que fazem a casa parecer um consultório. A antiga era amarelada. Talvez devesse ter comprado duas, uma para guardar. Nunca se sabe quando uma lâmpada vai queimar, embora seja justamente só o que se sabe sobre lâmpadas. A camisa azul secou. Esqueci de retirá-la do varal. Choveu novamente durante a noite, pouca coisa, mas o suficiente para começar tudo outra vez. As folhas estão ficando mais escuras junto ao poste. Algumas chegaram à sarjeta. Deve haver um jeito certo de recolhê-las, talvez com um saco grande, mas não tenho nenhum.",
      "O resultado do exame. Estava dentro de uma pasta, junto a uma conta de internet que já paguei e um papel de garantia de alguma coisa que não lembro de ter comprado. Tudo normal, disseram. Que bom. Não que esperasse outra coisa, mas nunca se sabe, hospitais existem para isso também, para lembrar às pessoas que há coisas que podem estar erradas dentro delas sem que percebam. Saí com fome outra vez, embora tivesse almoçado pouco antes. Um cachorro-quente agora seria excessivo. Talvez um doce. Há uma padaria perto do laboratório, mas não gosto dos doces de lá. São muito grandes e têm pouco recheio. Parece que fazem os bolos para pessoas que nunca comeram bolo na vida. O céu estava aberto quando voltei. Não gosto tanto assim. O sol bate diretamente na sala durante a tarde, e há uma cadeira que fica quente demais para sentar. O homem teria gostado desse tempo? Não sei se gostava de sol. Só o vi algumas vezes pela manhã.",
      "A casa ao lado continua fechada. A mangueira perdeu mais folhas do que eu imaginava. Há um pequeno galho caído perto do portão, já está seco, deve estar ali há algum tempo. Não sei por que ninguém recolheu. Talvez a filha ainda não tenha voltado, talvez tenha vendido a casa, talvez esteja esperando alguém resolver tudo por ela. É possível que tenha outras coisas para fazer, naturalmente. Pessoas têm outras coisas para fazer. Eu também. A torneira da cozinha começou a pingar. Não é muito, mas faz um barulho irritante durante a noite. Tic. Tic. Tic. Já contei os intervalos, não são regulares. Isso me incomoda ainda mais. Deveria chamar alguém. Ou apertar a torneira, mas não sei se isso resolve. O detergente está acabando.",
      "A roupa do varal está seca outra vez. A camisa azul, pelo menos. As outras já foram para o armário. Não sei por que guardo roupas que nunca uso. Talvez porque um dia vá precisar delas, embora esse dia nunca chegue. Há uma calça que não visto há anos, e ainda assim me parece errado jogá-la fora. Deve ser porque custou dinheiro. Ou porque alguém me deu. Não lembro. O homem também devia ter roupas que não usava. Será que a filha ficou com elas? É uma coisa desagradável, mexer nas roupas de alguém que morreu. Não sei por que pensei nisso. O arroz acabou outra vez. Não sei como isso acontece. Parece que compro um pacote e logo já não há nada. Embora seja possível que esteja usando mais do que deveria. Há quem faça comida para vários dias. Admirável. Não consigo comer a mesma coisa tantas vezes.",
      "A moça do mercado. Sacola? Disse que não. Depois precisei carregar tudo nas mãos. Aparentemente não aprendo. Na volta, as folhas tinham avançado até a entrada da casa. Algumas estavam presas na grade. Outras tinham passado para o outro lado. Não é minha calçada. Mas o vento não parece conhecer muito bem os limites das propriedades. Talvez seja por isso que as pessoas levantem muros. O muro do vizinho tem uma rachadura perto do portão. Acho que nunca ninguém consertou. Não sei por que estou pensando nisso. Ontem vi um pássaro morto na calçada. Perto do poste. Não sei se tem alguma coisa a ver. Provavelmente não. Os pássaros morrem em todos os lugares. Não precisam de um motivo especial.",
      "Acordei às seis e quarenta e cinco. O despertador ia apitar às sete. Havia folhas junto ao portão. Muitas. Algumas tinham chegado até a minha entrada. O vento deve ter passado a noite trabalhando. A vassoura está atrás da porta. A minha, naturalmente. Quinze minutos pouca diferença fazem. O café pode esperar. As primeiras folhas estavam fáceis. As outras tinham grudado no chão. Precisei molhar um pouco para soltá-las. Não sei varrer muito bem. Parece que sempre sobra alguma coisa nos cantos. O homem fazia isso depressa. Ou parecia. Nunca prestei atenção por tempo suficiente. Uma folha ficou presa debaixo do portão. Outra foi parar na rua. O vento trouxe duas de volta.",
      "Ainda não são sete. A camisa azul continua úmida. Deveria ter comprado mais pão ontem.",
    ],
    connections: {
      sameMood: {
        type: "poem",
        id: "engrenagem",
        label: "Poema: Cronômetro sobre a Mesa",
      },
      contrast: {
        type: "story",
        id: "a-cadeira-ainda-esta-de-pe",
        label: "Conto: A cadeira ainda está de pé",
      },
    },
  },
];

export const SECRET_ARCHIVES = [
  {
    id: "bastidores-cadeira",
    title: "Bastidores · A cadeira ainda está de pé",
    unlockHint:
      "Conclua a leitura do conto 'A cadeira ainda está de pé' para liberar estas notas.",
    requirement: { specificWorkId: "a-cadeira-ainda-esta-de-pe" },
    context: "Notas de escrita & Frases descartadas",
    image: "assets/manuscripts/rascunho-cadeira.jpg",
    paragraphs: [
      "A imagem inicial deste conto nasceu antes do narrador: uma cadeira branca de plástico na calçada, com uma perna torta, segurando o peso de um dia inteiro.",
      "Trecho descartado da primeira versão: 'O piano não precisava estar afinado para continuar ocupando a sala. Algumas coisas ficam apenas para impedir que o espaço fique vazio demais.'",
      // "Salvar a imagem como assets/manuscripts/rascunho-cadeira.jpg.",
    ],
  },
  {
    id: "bastidores-seis-quarenta-cinco",
    title: "Bastidores · Seis e quarenta e cinco",
    unlockHint:
      "Conclua a leitura do conto 'Seis e quarenta e cinco' para revelar este arquivo.",
    requirement: { specificWorkId: "seis-e-quarenta-e-cinco" },
    context: "Caderno de observações & Estrutura",
    image: "assets/manuscripts/rascunho-manha.jpg",
    paragraphs: [
      "Todo o conto foi construído em torno da repetição silenciosa: o homem que varre as folhas da mangueira, a camisa azul no varal e os quinze minutos antes de o despertador tocar.",
      "Quando o vizinho desaparece, a ausência não precisa ser explicada com grandes cenas — basta a vassoura encostada e as folhas voltando a se acumular junto ao poste.",
    ],
  },
  {
    id: "caderno-poetica",
    title: "Caderno · O limiar entre fantasia e drama",
    unlockHint:
      "Leia 3 poemas no baralho ou na estante para revelar este fragmento.",
    requirement: { minWorksRead: 3 },
    context: "Reflexão sobre escrita",
    image: "",
    paragraphs: [
      "A fantasia e o realismo psicológico parecem territórios opostos apenas para quem olha o mapa de longe. De perto, ambos nascem da mesma pergunta: o que acontece quando uma consciência enfrenta aquilo que não cabe na linguagem comum?",
      "Seja diante de uma guerra ancestral entre anjos e demônios, seja diante de uma xícara rachada no fundo do armário, o texto só respira quando deixa espaço para o leitor completar o silêncio.",
    ],
  },
];
