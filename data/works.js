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
    "Quando o feitiço que os escondia se rompe aos dezoito anos, os gêmeos Peter e James são arrancados de uma vida comum e lançados em lados opostos de uma guerra esquecida por Deus. Enquanto James é arrastado para a última fortaleza dos anjos, Peter, declarado pelo próprio destino um erro no tecido do universo, precisa sobreviver a dimensões de magia antiga, monstros mitológicos e demônios armado apenas com humor ácido e um poder que nunca deveria ter despertado.",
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
      "Anjos, demônios e a Chama primordial compõem o universo de A Profecia do Herdeiro. Explore seus lugares, personagens, criaturas e acontecimentos.",
    linkLabel: "Conhecer o universo",
    route: "universo",
  },
  {
    id: "frestas-cotidiano",
    tag: "Contos & Realismo",
    title: "Frestas do Cotidiano",
    description:
      "Contos em que a rotina, a memória e os pequenos acontecimentos deixam aparecer aquilo que costuma passar despercebido.",
    linkLabel: "Explorar contos",
    route: "contos",
  },
  {
    id: "projetos-futuros",
    tag: "Em Escrita",
    title: "Próximas Obras & Manuscritos",
    description:
      "Projetos em desenvolvimento, entre novas narrativas longas, histórias com caminhos alternativos e outras possibilidades de leitura.",
    linkLabel: "Abrir Arquivo Perdido",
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

  /*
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
      "Uma casa, um piano fechado e lembranças que se confundem entre passado e presente.",
    bgMode: "rain",
    contentWarning: "Nota de leitura: memória familiar, luto e finitude.",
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
      "O café, a rua e um vizinho que varre as folhas da mangueira: uma manhã que se demora nos detalhes.",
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
      "A louça continua na pia. A mosca também. Embora já não seja a mesma. Suponho que moscas não vivam tanto. Ou talvez seja sempre a mesma e eu não tenha reparado. Detergente novo. Mudaram a embalagem. Parece menor. O preço é o mesmo. Essas coisas me irritam mais do que deveriam. Não é pelo dinheiro, ou talvez seja. Mas não gosto que mudem alguma coisa e esperem que ninguém perceba. A embalagem antiga tinha um desenho de limão. A nova tem um desenho de limão também, mas menor. Não sei por que me interessa isso. A casa ao lado está com as janelas abertas há alguns dias. O homem não apareceu novamente. Talvez esteja doente. Ou viajado. As pessoas viajam. Não sei se ele viajava. Nunca o vi com malas. Nunca o vi com nada, na verdade, além da vassoura.",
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
  {
    id: "a-rosa-de-rosa",
    title: "A rosa de Rosa",
    subtitle:
      "Cinco pétalas, um balde na esquina e uma garrafa cortada sobre a mesa: o tempo medido pelo que cai e pelo que se guarda no bolso.",
    bgMode: "embers",
    contentWarning: "",
    excerpt:
      "A rosa está no balde há três dias. Cinco pétalas, um caule comprido, alguns espinhos que Rosa ainda não retirou. Não é a mais bonita da loja. Também não é a mais feia. Está no balde, mergulhada até a metade, e está sobre uma mesa, dentro de uma garrafa cortada.",
    paragraphs: [
      "A rosa está no balde há três dias. Cinco pétalas, um caule comprido, alguns espinhos que Rosa ainda não retirou. Não é a mais bonita da loja. Também não é a mais feia. Está no balde, mergulhada até a metade, e está sobre uma mesa, dentro de uma garrafa cortada.",
      "Três dias é bastante tempo para uma flor.",
      "Na floricultura da esquina, o cheiro de terra molhada mistura-se ao de água parada. Há baldes encostados uns nos outros, vasos, prateleiras de madeira úmida, talos pendurados perto da janela por onde entra uma luz pálida. As orquídeas pedem demora, os cravos teimam em durar, os lírios mancham de amarelo os dedos pequenos de Rosa, de unhas machucadas. As rosas são mais fáceis. É o que ela diz perto do balcão, ou dirá depois, quando o balde estiver vazio.",
      "Vultos passam pela porta, param diante dos vasos, escolhem. Mãos erguem uma margarida, dois lírios, um buquê de flores do campo. Uma rosa branca para uma moça que faz anos. Rosas vermelhas para uma mulher que talvez não goste delas. Sempre há uma mulher nas vozes que entram. Uma vez um homem levou flores para outro homem, e Rosa apenas cortou os talos sem dizer nada. Quase sempre é para uma mulher.",
      "A rosa sabe disso.",
      "Entram com pressa, param diante dos baldes, perguntam o preço. Alguns estendem notas amassadas, outros deixam moedas tilintar na palma antes de escolher, outro traz uma sacola de pão quente debaixo do braço, outro tem no dedo a marca pálida de uma aliança que já não está lá. Um deles nunca leva nada; fica parado perto da porta, olhando os vasos.",
      "São todos o mesmo homem, naturalmente. O que importa? Têm mãos, têm uma casa para onde voltar, dizem todos que é para a mulher.",
      "— É para minha mulher — diz um deles.",
      "A frase cai seca no ar da loja, igual à da semana passada, igual à que dirá quando já não houver mulher alguma. Tem os cabelos escuros, uma camisa clara e uma pequena cicatriz perto do polegar. Tira algumas notas do bolso, conta. Olha os vasos outra vez.",
      "— Quanto custa aquela?",
      "Os dedos de Rosa fecham-se em torno do caule e erguem a rosa vermelha acima das outras.",
      "— Essa?",
      "— Sim.",
      "O homem examina a flor de perto. Não pergunta o nome dela. Nunca perguntam. Rosa diz o preço, e ele demora um pouco antes de responder. Conta o dinheiro outra vez.",
      "— Pode ser.",
      "Não quer embrulho. Não quer cartão. A lâmina da tesoura corta a ponta do caule. Um clique. A água escorre pelos dedos de Rosa — ou já escorre dentro de uma garrafa cortada, longe dali. A rosa sente a cicatriz perto do polegar fechar-se contra sua casca. As mãos são grandes, mas não apertam.",
      "Na mesa de madeira riscada, a cicatriz pousa perto de um prato. Há uma mulher do outro lado, os cabelos presos, uma colher batendo na borda da xícara. Não é uma colher. É uma faca. A mulher tem as mãos pequenas, as unhas machucadas, o mesmo cheiro de talo partido.",
      "Rosa.",
      "Outra mulher. A mesma, antes da loja, ou depois dela.",
      "A porta bate atrás dele e a luz da rua fere de repente. Uma árvore na calçada, uma bicicleta encostada no muro, uma criança correndo com um sapato desamarrado. O homem caminha devagar, sem pressa de chegar, os dedos fechados em torno do caule.",
      "Uma pétala se solta.",
      "Pousa na camisa clara, perto do bolso. O homem para no meio da calçada, recolhe-a entre dois dedos e a guarda lá dentro, no escuro do tecido. A rosa conta: quatro. A pétala no bolso ainda é dela. A conta não fecha.",
      "Além da janela, ou antes do balde, uma menina corre entre os canteiros com os joelhos sujos de terra. Alguém chama por ela da varanda, com a voz de Rosa, ou da mulher do vestido azul. A menina não atende. Uma rosa cai na terra e ela a recolhe; fecha uma pétala na mão suja, antes de existir camisa, antes de existir bolso.",
      "A cortina branca se mexe pouco diante da janela aberta. O homem entra, deixa as chaves caírem no mesmo lugar de sempre. Ouve-se o chiado da torneira aberta, o som seco de plástico sendo cortado, a água enchendo um recipiente fundo.",
      "A rosa desce na água fria, sobre a mesa.",
      "É uma mesa conhecida. Tem um risco perto da borda e a mancha redonda de um copo que ainda não foi pousado ali. A cadeira do outro lado está vazia, mas continua de pé. O homem a puxa um pouco para trás.",
      "— Trouxe uma rosa — diz.",
      "Ninguém responde.",
      "A mulher tem os cabelos negros, ou castanhos. Usa um vestido azul e traz uma mancha de farinha na manga, perto das unhas machucadas. O homem está à porta com uma rosa na mão — ou sem flor nenhuma, só com o cheiro de terra nos dedos. Ela diz que não precisa, que ele joga dinheiro fora, que há coisas mais importantes. Depois pega a flor e a põe num copo.",
      "O homem senta-se. Tira a carteira, conta o dinheiro que restou e torna a guardá-lo. Depois olha para a flor.",
      "— Está bonita — diz.",
      "A água está fria. Na parede, a sombra da flor não se mexe.",
      "O homem levanta-se. A porta da geladeira abre-se e derrama um retângulo claro no chão frio antes de tornar a fechar. Sobre a pia, a faca corta o pão. Ele põe um prato sobre a mesa. Depois pega outro. Fica um tempo com ele suspenso nas mãos, antes de devolvê-lo ao armário.",
      "A cadeira continua vazia.",
      "Na floricultura, Rosa varre a calçada. Uma folha seca cruzou a porta, e ela a empurra para fora com a vassoura. Depois rega as plantas; gotas frias caem sobre as pétalas. Ao lado, dentro do balde perto do balcão, há um espaço vazio, embora ali ainda esteja uma rosa vermelha de cinco pétalas. Nos fundos da loja, um cano pinga em intervalos iguais.",
      "O homem volta na semana seguinte.",
      "Volta sempre. Já voltou.",
      "Às vezes compra uma rosa vermelha, às vezes uma branca, às vezes entra só com um saco de pão debaixo do braço e não leva nada. Uma vez sua mão estendeu-se até um lírio, hesitou e recuou. Disse que não era a mesma coisa. Rosa perguntou o que procurava, e ele respondeu que não sabia. Ficou olhando para os vasos durante algum tempo, depois escolheu uma flor pequena, de caule fino. Pagou com moedas.",
      "A rosa está lá naquele dia. É outra. É a mesma. Há muitas rosas na loja, e todas têm cinco pétalas, ou seis, ou sete, e todas já beberam da mesma água fria numa garrafa cortada. A dela tem cinco. Tem certeza. Está no balde, na mão dele e sobre a mesa riscada.",
      "A mulher não está mais lá. Ainda não chegou. Está no jardim. Saiu para comprar pão. Morreu. É ela quem fecha a floricultura no fim da tarde. A rosa não sabe o que é morrer. Sabe apenas que algumas flores somem para os fundos da loja e não voltam, e que Rosa nunca diz para onde vão.",
      "O homem dorme sentado. A cabeça apoiada nos braços, a camisa ainda abotoada, a mão perto da garrafa. A rosa inclina-se um pouco para a janela. Lá fora, um carro passa devagar. Alguém chama por uma criança. Uma porta bate.",
      "Já foi cortada, mas ainda está no balde. Já escurece dentro da garrafa, mas ainda espera perto do balcão. A mão do homem fecha-se no caule, a tesoura dá o clique, a pétala cai na camisa, a água esfria.",
      "Rosa fecha a floricultura.",
      "A chave gira na fechadura. As luzes se apagam. Amanhã haverá outras flores, outros homens, outras mulheres. A loja fica aberta até o fim da tarde, e alguém entra procurando uma rosa vermelha. Talvez o mesmo homem. Talvez outro.",
      "O homem acorda. A rosa perdeu outra pétala. Ele a encontra sobre a mesa, pega-a com os dedos e guarda-a no bolso da camisa, junto da outra.",
      "— Boa noite — diz.",
      "A cadeira continua vazia.",
      "A rosa fica ali, na garrafa, com três pétalas e um caule que começa a escurecer. A água já não está limpa. A luz se apaga com um estalo seco. No escuro, a rosa ouve os passos afastarem-se pelo corredor, o rangido de uma porta que se encosta, o tilintar abafado das moedas e das chaves quando o tecido é dobrado longe da mesa.",
      "Dentro do bolso, em algum lugar da casa escura, duas pétalas secam juntas. Outras virão, de outras rosas, de outros dias, guardadas todas no mesmo lugar. A rosa não sabe quais são suas. No silêncio da cozinha, durante a noite, outra pétala se solta e toca a madeira riscada. O homem, quando voltar pela manhã, recolherá também aquela, e terá no bolso um pouco daquilo que não conseguiu levar para casa.",
    ],
    connections: {
      sameMood: {
        type: "story",
        id: "a-cadeira-ainda-esta-de-pe",
        label: "Conto: A cadeira ainda está de pé",
      },
      contrast: {
        type: "story",
        id: "seis-e-quarenta-e-cinco",
        label: "Conto: Seis e quarenta e cinco",
      },
    },
  },
  {
    id: "o-nome-dele",
    title: "O nome dele",
    subtitle:
      "Uma aliança na mesa, um vestido azul e o café que esfria enquanto as épocas de um casamento se misturam num quarto.",
    bgMode: "rain",
    contentWarning: "",
    excerpt:
      "A moça pergunta que dia é hoje e eu digo o nome dele. Ela anota alguma coisa na prancheta com uma caneta azul que falha no começo do traço, ou talvez não seja uma prancheta, talvez seja o papel que tinha o nome dos dois em cima da mesa, perto da xícara onde o café já esfriou.",
    paragraphs: [
      "A moça pergunta que dia é hoje e eu digo o nome dele.",
      "Ela anota alguma coisa na prancheta com uma caneta azul que falha no começo do traço, ou talvez não seja uma prancheta, talvez seja o papel que tinha o nome dos dois em cima da mesa, perto da xícara onde o café já esfriou. A moça tem as mãos frias quando ajeita a manga do meu casaco. Não é o vestido branco, nunca foi branco, era o azul de ir à missa, o único que servia direito na cintura e não mostrava poeira na barra, mas agora está largo demais nos ombros e cheira a remédio e sabão de pedra.",
      "Foi numa praça que ele disse meu nome pela primeira vez. Ou num salão, com música alta demais para conversar perto da janela, ou na porta da igreja depois da chuva, quando o chão ainda estava escuro de água e havia arroz grudado no salto do sapato. Eu fingi que não ouvi só para ouvir de novo. Ele chegou mais perto, ajeitou a gravata que nunca ficava reta, e disse outra vez, bem devagar. Naquela tarde havia uma banda tocando fora do compasso perto do chafariz, e a tinta verde do banco descascava e grudava na barra da minha saia. Ele perguntou se o lugar estava ocupado, mesmo com o banco inteiro vazio, e eu mantive as mãos fechadas em cima da bolsa para ele não reparar no esmalte lascado do dedo indicador.",
      "A aliança não entrava no dedo. Estava calor, os dedos inchados da caminhada até o cartório, e ele ria baixo para ninguém perceber enquanto forçava o aro contra a junta, girando devagar até passar e ficar ali, apertado, brilhando na luz da tarde. Agora o dedo está fino e liso, com a pele solta sobre os ossos, sem marca nenhuma, porque a aliança ficou em cima da mesa, ao lado da xícara, bem onde ele deixou antes de pegar a mala no corredor. Ou talvez eu tenha tirado para sovar massa. Massa sempre gruda debaixo do ouro e depois dá um trabalho enorme para limpar com a ponta de um palito. Eu costumava fazer pão aos sábados, ou só quando chovia, não, nunca soube fazer pão direito, quem sabia era minha mãe, e minha mãe tinha uma marca de queimadura perto do pulso que fez com o ferro de passar roupa numa véspera de domingo.",
      "Você quer café, eu perguntei.",
      "A água já estava fervendo no bule, ou o gás já tinha acabado no meio da manhã, não sei, porque ele estava de costas com a mão na maçaneta e não respondeu. A gravata continuava torta por cima da camisa clara. A chave girou duas vezes na fechadura. Depois o corredor ficou comprido demais para atravessar, e eu fiquei sentada olhando para a aliança pequena perto do pires, esperando que ela fizesse algum barulho contra a madeira. Quando ele passou com a mala marrom, aquela que tinha o fecho quebrado e só fechava se a gente apertasse a tampa com o joelho, o canto duro raspou na parede perto do interruptor e deixou um risco escuro. No dia seguinte tentei tirar a marca com um pano úmido, mas a tinta saiu junto com a sujeira e ficou uma mancha cinza que parecia uma nuvem.",
      "A moça traz um copo de plástico com água morna e dois comprimidos na palma da mão. Ela diz que precisa tomar antes do almoço, mas ainda é cedo, o sol nem bateu no muro do quintal e o pão ainda deve estar quente na padaria da esquina. Eu pergunto se ele já tomou o dele. Ela me olha por um instante sem responder, ajeita o travesseiro atrás das minhas costas e torna a perguntar se eu sei onde estou.",
      "Estou na sala, naturalmente. A mesa está logo ali, com a toalha bordada que minha mãe deu de presente e a mancha redonda onde a xícara ficou pousada a manhã inteira. Uma das pernas da mesa balança quando a gente encosta o cotovelo, então ele dobrou um pedaço de papelão tirado da tampa de uma caixa de sapatos e enfiou debaixo do pé de madeira para a sopa não derramar. Quando chove, a goteira perto da porta faz um estalo seco no piso, igual ao salto dele subindo a escada da igreja. Naquele dia também choveu. Ele abriu o guarda-chuva preto e cobriu só o meu lado, deixando o ombro direito inteiro molhado, e quando eu estiquei a mão para endireitar a gravata dele, ele segurou meu pulso e riu daquele jeito curto, quase sem abrir a boca.",
      "Agora, quando levanto a mão, alguém segura meu pulso outra vez. São os dedos frios da moça procurando a batida debaixo da pele, contando em silêncio enquanto olha para o relógio preso no bolso do jaleco. O jaleco é branco. Por que você está vestindo branco, eu pergunto, branco encarde fácil na rua de terra. Foi por isso que eu não quis casar de branco, porque a gente ia voltar a pé pela rua sem calçamento, então usei o azul de ir à missa, com os botões pequenos na frente que eu mesma preguei na véspera à luz do abajur. Minha irmã disse que azul era uma cor triste demais para casamento, mas minha irmã ria alto de qualquer coisa e fazia todo mundo olhar na rua. Ela levou uma bandeja de doces embrulhados em papel de seda, e a chuva derreteu o açúcar antes que alguém conseguisse comer. Dedos grudentos. Tudo gruda quando faz calor. Hoje os botões são grandes demais e meus dedos não alcançam as casas direito, ficam tremendo no meio do caminho até a moça vir fechar um por um.",
      "Alguém dizia que era preciso assinar um papel. O escrevente tinha uma mancha de tinta no dedo médio e havia um calendário pendurado na parede atrás dele com a fotografia de uma cachoeira que não parecia de verdade. Ele empurrou o livro aberto por cima do balcão e apontou com a unha onde eu devia colocar o nome. A pena arranhava o papel grosso. A letra dele veio primeiro, grande e inclinada para a frente, ocupando quase toda a linha, e o meu ficou apertado logo depois, pequena, encostada na margem, tremendo um pouco porque a gente tinha tomado café em jejum antes de sair de casa. Depois, muito depois, havia outro papel em cima da mesa da cozinha, dobrado em três partes perto da xícara fria, mas a tinta já estava seca e ninguém segurou minha mão para mostrar onde escrever.",
      "O leite ferveu e derramou no fogão. Preciso limpar a boca do queimador antes que ele volte, porque se ele vir a crosta seca ali em cima não vai brigar nem dizer nada, só vai ficar olhando e raspando o queimado com a ponta da unha, do mesmo jeito que fazia quando a gente morava no quarto dos fundos e o fogareiro tinha só duas bocas. Ele sempre fazia isso. Ficava parado perto da pia, com os sapatos cheios de poeira branca, raspando a sujeira devagar enquanto esperava a água esquentar. Uma vez um cachorro amarelo seguiu a gente desde a praça por três quarteirões, e ele queria levar o bicho para dentro, mesmo sem ter quintal nem comida sobrando. Não gosto de cachorro atrás de portão, mas aquele não latia, só vinha atrás olhando para os calcanhares dele.",
      "Ele não levou o guarda-chuva. Eu lembro disso porque o cabo de madeira ficou encostado atrás da porta do corredor enquanto a mala batia contra o batente. Ou talvez ele nunca tenha tido guarda-chuva nenhum, porque sempre dizia que guarda-chuva era coisa de gente que não sabia andar depressa. Mesmo assim, o cabo escuro está encostado ali no canto, e ninguém sai na chuva sem proteção quando a nuvem já escureceu o telhado todo. Ele deve ter descido até a esquina, visto que o céu ia desabar, e agora está voltando pela calçada, desviando das poças para não sujar o sapato. O ferrolho do portão faz um rangido seco quando alguém levanta por fora, e eu sempre sei que é ele antes mesmo de ver a sombra no vidro fosco.",
      "A moça puxa a cortina para o lado e a luz entra branca demais no quarto, apagando a sombra da cadeira no chão. Olho para o teto procurando a mancha marrom perto do canto onde a telha escorregou no último temporal, mas este teto é liso e branco, com uma lâmpada redonda no meio que faz um zumbido fino quando fica acesa. A moça pergunta se eu dormi bem, se senti dor nas pernas, se quero que ligue a televisão para passar o tempo. Não gosto da televisão ligada durante o dia, faz barulho demais e não deixa ouvir o portão abrir, nem o rádio da vizinha tocando as notícias do meio-dia enquanto ela grita com o cachorro no quintal.",
      "Ele gostava de comer arroz com ovo quando não tinha mais nada no armário, mas sempre reclamava que o saleiro estava entupido. Tudo entope quando chove. O saleiro, a fechadura da porta, o ralo do tanque. Agora trazem comida num prato fundo sem sal nenhum, batata amassada e um pedaço de frango branco sem pele. A moça segura a colher perto da minha boca e espera que eu abra, exatamente como minha mãe fazia quando eu era pequena e tinha febre, soprando a comida três vezes antes de encostar no meu lábio.",
      "Havia arroz no chão. Os grãos brancos espalhados pelos degraus de pedra da igreja, misturados às folhas molhadas que o vento trouxe da praça, e os pombos desceram do telhado antes mesmo de a gente chegar à esquina. Ele pisava devagar para não escorregar, segurando minha mão com força, embora o chão estivesse seco, embora a sala estivesse quieta, embora não houvesse mais ninguém na escada além da moça de jaleco branco anotando números na prancheta. Ontem esqueci de lavar o arroz antes de colocar na panela e a água ficou turva e transbordou no fogão. Preciso ir lá limpar antes que ele veja.",
      "O café esfriou na xícara. Ficou uma película escura na borda, igual à marca que o batom deixou no lenço quando ele limpou meu rosto na saída da igreja. Eu guardei aquele lenço dobrado dentro da gaveta da cômoda, junto com uma passagem de ônibus velha e as fotografias que amarelaram nos cantos, mas a gaveta agora só tem meias grossas e uma caixa de papelão com meu nome escrito de caneta preta na tampa. Não sei por que escrevem meu nome nas coisas se eu ainda estou aqui.",
      "Ele voltou.",
      "Não, a mala. A mala ainda não está no corredor e a aliança continua em cima da mesa, brilhando fraco na luz que vem da janela, perto do pires onde o café esfriou. Ele está voltando. Acabou de dobrar a esquina da praça, onde disse meu nome pela primeira vez e esperou que eu olhasse para trás. Eu fingi que não ouvi, olhei para o chão onde havia arroz e chuva e poeira branca na ponta do sapato esquerdo dele, e esperei que ele dissesse outra vez, com a gravata torta e as mãos quentes procurando as minhas.",
      "A moça fecha a prancheta, guarda a caneta azul no bolso e puxa a cadeira para perto da cama. O vento mexe a cortina devagar, trazendo um cheiro de terra molhada e café passado na casa vizinha, ou talvez seja o meu café que acabou de ferver na cozinha e vai derramar se ninguém apagar o fogo. Ela inclina a cabeça, fala baixo e pergunta outra vez que dia é hoje.",
      "Eu olho para a porta entreaberta, onde ele acabou de parar com a gravata torta e os sapatos molhados de chuva, e digo o nome dele.",
    ],
    connections: {
      sameMood: {
        type: "story",
        id: "a-cadeira-ainda-esta-de-pe",
        label: "Conto: A cadeira ainda está de pé",
      },
      contrast: {
        type: "story",
        id: "seis-e-quarenta-e-cinco",
        label: "Conto: Seis e quarenta e cinco",
      },
    },
  },
  {
    id: "a-linha-de-dentro",
    title: "A linha de dentro",
    subtitle:
      "Um barco parado no largo, um nó que não solta e a fronteira entre corpo, memória e água.",
    bgMode: "rain",
    contentWarning: "Nota de leitura: doença, luto e dissolução.",
    excerpt:
      "Puxar é uma maneira de ficar. Meu pai me ensinou isso antes da vara, quando deixou a linha correr entre meus dedos pela primeira vez.",
    paragraphs: [
      "Puxar é uma maneira de ficar. Meu pai me ensinou isso antes da vara, quando deixou a linha correr entre meus dedos pela primeira vez. Eu ainda não entendia, mas a mão já sabia fechar em torno do fio. A linha fina marca o dedo indicador, cava uma pequena vala na pele que demora a voltar. Trouxe a garrafa de água, o pão embrulhado no pano e a caixa de anzóis. Esqueci o casaco.",
      "Meu pai nunca esquecia nada. Tinha o pano no bolso e uma faca pequena de cabo escuro. A lâmina abria o peixe de uma ponta à outra sobre a tábua, o sangue descendo até a quina da madeira. Meu filho tinha medo daquela faca. Eu também tive. O pai dizia que o peixe precisava abrir, não há outro jeito de chegar à carne, e enfiava os dedos por dentro da barriga prateada. A mão dele entrava no peixe e a minha entrava na mão dele: essa temperatura ainda mora no meu pulso. O menino olhava de longe, os pés descalços na areia, esperando o chamado. Depois fui eu que chamei. O pai já estava na proa.",
      "Estou sozinho no barco. A água está morna. Há um pouco de vento, não levanta a superfície, só empurra o barco de lado e deixa uma faixa escura junto ao casco. Alguém contou as respirações e parou no número doze. Meu pai proibia contar as ondas: a gente começava por uma e, quando chegava à décima, já não sabia se era a mesma que tinha contado antes. O médico escreveu no papel branco. Câncer. Câncer. Que sentido tem escrever o que o corpo já carrega sem letra? O médico tinha a mão limpa. Meu pai nunca teve a mão limpa.",
      "Quero pescar alguma coisa que não precise levar para casa.",
      "O anzol caiu longe. A linha riscou a superfície e sumiu. O fio desce reto e puxa o barco já balança de lado dentro do peito. A vara vibra entre as mãos. O horizonte não sai do lugar, embora tudo se mexa um pouco, a água debaixo do casco, o homem sentado, a camisa pregada nas costas. O fundo ainda não respondeu, mas alguma coisa já pesa na mão.",
      "O menino tinha os dentes separados na frente e um redemoinho no cabelo que não obedecia ao pente. O pai também. A mão pequena apertava a minha sobre a vara. Não aperta tanto, deixa correr. O fio queimava o indicador quando o peixe corria, e ele ria, sem medo da ardência, rindo inteiro para o vento. Eu penteava o cabelo do pai. Ele penteava o do menino. A água bate no casco e molha o pão ainda está inteiro dentro do pano.",
      "Naquele tempo havia sempre pão. Um pedaço para cada um, às vezes dois para o menino, fome grande depois de remar. Meu pai partia o seu ao meio e deixava uma metade no meu colo. Eu fazia o mesmo com meu filho. O pano ficava úmido, cheiro de farinha e de peixe juntos, areia grudada nos pedaços caídos perto dos pés. Hoje o pão está sobre o banco. Não abri o pano. O sal secou na dobra, deixou uma linha branca. O sal, o sal que come e segura tudo ao mesmo tempo.",
      "O peixe sabe.",
      "O peso chega primeiro no braço, depois no ombro, depois atrás do osso. O pai puxava com o corpo inteiro. O menino puxava olhando a cara do homem — um susto claro subindo da ponta dos dedos até o rosto antes de o peixe aparecer. A água devolve o olho sem piscar. Guelra aberta, boca vermelha, tábua, balde. Respirar depois que acabou a água. O menino soprava as guelras, queria o peixe de volta no fôlego. Meu pai mandava parar. Eu dizia para deixar. A boca continuava aberta, recebendo o ar que não vinha.",
      "Pela manhã a camisa estava limpa sobre a cadeira. A enfermeira trocou o lençol na janela branca sem sol. O homem deitado sentia a dobra do tecido no lado esquerdo, perto das costelas. Na casa da margem entra o sol nas costas do pai sentado à mesa. O homem no barco não deita. A cama subiu quando passou uma onda e a enfermeira segurou o braço não bebe com a linha presa na mão. Ela tem o rosto da mãe que não conheci. Ela tem o rosto da mãe que esqueci. O copo na mesa com água até a metade, a marca da boca na borda, uma pequena crosta de sal onde o vidro secou.",
      "Meu pai não bebia água pescando. O mar já era água demais. Levava café em garrafa de alumínio, deixava esfriar até ficar amargo e preto. O menino molhava a boca na água do barco, escondido, eu fingia não ver. Depois cresceu, passou a trazer mochila, camisa extra, o telefone sem sinal ali no largo. Um dia disse que não podia ir. No outro também. Eu disse que não tinha problema. O pai ficou olhando a água por um tempo e recolheu a linha. O anzol veio vazio.",
      "A linha está na mão do pai. Passa no osso da minha. Sai pela unha comida do menino. A aliança que ele ainda não usa aperta o indicador. Quando crescer vai me levar para pescar. Já levou. Os pés pequenos batem na borda da proa. O mar espera. O chapéu de palha tem uma falha na aba por onde entra um pedaço de manhã. O pai inclina a cabeça e a luz atravessa a trama, desenha pequenos quadrados na testa. A mesma luz abre manchas no meu braço. A pele está mais fina, os pelos molhados mesmo quando o vento sopra.",
      "Meu pai morreu na terça. Era domingo quando não fomos pescar e a casa encheu de pratos cobertos com pano. Havia um peixe no tanque desde a véspera. Ninguém trouxe aquele peixe, ele só estava lá. O menino tinha ido à cidade com a mãe. Depois o peixe sumiu. O pai sumiu. O menino foi para a escola. Ficou a vara, a faca e o chapéu com a falha na aba dentro de algum armário. O sal come devagar e deixa a forma. Uma vez achei o chapéu atrás das caixas, com uma aranha dentro. Sacudi a areia, passei a mão na aba e guardei outra vez. O menino perguntou de quem era. Eu disse que era meu. E não menti: de tanto não saber de quem é, já não cabe em ninguém.",
      "A água puxa.",
      "O braço sobe sem ordem. A fisgada entra no peito atravessa o ombro acha o nó precisa ficar firme. Precisa deixar correr. O fio passa pela argola da vara e volta pelo ar, treme antes de tocar a água, estremece no dedo. Lá embaixo alguma coisa acompanha. Não há pressa. O peso cresce devagar, devagar, o barco inclina e o homem inclina junto, a borda quase roça a superfície, o sal chega ao canto da boca. O fio treme na água antes de tremer na mão.",
      "Faca escura, tábua molhada, a guelra fria antes do osso, o dente separado no vento, o redemoinho sem pente, sal no corte do dedo, a camisa branca dentro do balde, água pela metade do copo, sal. O pai limpava o peixe com a faca e eu segurava a cauda. O menino segurava minha camisa para não escorregar. A cauda batia na madeira, a madeira batia no barco, o barco recebia a onda por baixo. Ninguém soltava. A pancada passava de uma coisa à outra, sem encontrar onde parar.",
      "O riso arrebenta a linha com a boca cheia de vento. O riso agora está dentro da água e a água ri de boca aberta. O menino se inclina para olhar, o homem segura seu cinto, o pai segura o homem pelo ombro. O peixe escapa e a linha volta depressa, chicoteando a superfície. Um risco vermelho fica no indicador. O pai cospe no mar. O menino ri mais alto. Areia entre os dentes, gosto salgado, sol na nuca.",
      "Não volto para a margem. Na margem há cadeira, camisa parada, telefone. Não quero ouvir o nome na boca de outra pessoa. No barco, ele já se soltou de mim. O pai chama menino mesmo com o filho na porta. O filho chama pai mesmo sem mão para segurar. O menino debaixo da mesa, o pai na porta, a mão na nuca para não cair. O telefone toca e alguém deixa tocar, a onda bate na madeira, bate outra vez, a cama estreita prende o corpo pelas laterais. A enfermeira diz que precisa trocar o curativo. O pai diz para não mexer no anzol. Meu filho pergunta se já podemos ir embora.",
      "O peixe veio.",
      "<noindent><em>O barco estremece, o peito acompanha, a linha corta o pulso<br />onde a agulha deixou a água descer fria, devagar<br />Deixa cansar, dizia meu pai<br />o braço cansa, o câncer também pesa<br />a linha corre até o cotovelo e volta<br />escama na camisa aberta, escama no papel branco<br />a letra grande entra no corte e não fecha mais<br />o risco seco da linha correndo<br />doze<br />puxa<br />deita<br />doze<br />a janela branca sem margem para os mortos<br />a boca larga lá embaixo puxa o anzol, o pão, a mão</em></noindent>",
      "<noindent><em>O homem se inclina mais<br />a água alcança a camisa, escurece no peito<br />desce pela costura até a manga<br />a borda recebe a onda e inclina o homem sobre a água<br />o ombro toca a superfície, afunda a dobra até o braço<br />uma faixa clara atravessa a manga<br />encontra o vinco da onda e continua para longe do barco<br />o fio ainda está preso ao indicador<br />a mão não se abre<br />o ombro fica fora, o rosto fica fora<br />mas a água sobe pela lateral do pescoço<br />até a pele junto à orelha<br />cabelo escuro, pesado, misturado à espuma<br />O braço entra na água e sustenta o barco pela borda<br />o peso muda de lugar<br />a camisa prende no peito, a água prende na camisa<br />e a costura que atravessa o ombro<br />segue pela superfície até sumir junto ao casco<br />a linha passa pelo corte do indicador e abre a pele outra vez<br />o sangue corre pelo dedo, encontra a água<br />e se espalha num fio estreito<br />acompanha a corrente debaixo do barco<br />o homem olha para a mão<br />a mão está baixa, encostada na superfície<br />o pulso erguido até a altura da madeira<br />o corte permanece no indicador, mas a água leva a cor</em></noindent>",
      "<noindent><em>Segura aqui.</em></noindent>",
      "<noindent><em>A mão pequena fecha na minha<br />dedo aberto, anzol, unha, a faca do nó<br />firme, precisa correr<br />o menino não levanta a vara<br />eu seguro por baixo, meu pai segura por cima<br />a mão pequena já não cabe inteira no meu pulso<br />agora alcança a vara sem ajuda<br />a mão de cima é maior agora<br />manchas escuras perto das unhas<br />pequena cicatriz na base do polegar<br />o fio atravessa a palma, sai entre os dedos, bebe o sal<br />uma voz chama do outro lado do barco<br />a boca abre para responder, entra vento, entra sal</em></noindent>",
      "<noindent><em>Pão molhado, o sal da tábua, escuro do fundo<br />mancha larga no peito sem pressa<br />peixe atravessando a dobra<br />cabeça pequena dormindo no joelho<br />chapéu caído no rosto, dormindo no barco<br />olho fechado via água<br />a agulha na mesa<br />o peixe sem água<br />respira, para, respira<br />doze</em></noindent>",
      "<noindent><em>A linha corre sobre a água<br />o sol toca o fio e o fio acende<br />um risco do barco até onde o céu encosta no mar<br />meu pai mandava olhar para longe quando o peixe cansava<br />nunca para a ponta da vara<br />o menino olhava para o pai, eu olhava para o menino<br />agora há uma distância curta entre a mão e a superfície<br />tão curta que a sombra do dedo toca a sombra da onda<br />o peixe puxa e a sombra se rompe</em></noindent>",
      "<noindent><em>A manga já não distingue o que é tecido do que é corrente<br />a madeira range, sob a superfície recebe o peso que escorre do ombro<br />o sal se junta no corte, endurece nas bordas, prende a pele ao fio<br />a dor mantém os dedos curvados<br />o corte deixa de sangrar onde a água fecha o pulso<br />o rosto continua acima da espuma<br />a boca aberta para o ar que vem do mar<br />e entra sem encontrar o caminho de volta</em></noindent>",
      "<noindent><em>A linha afrouxa.</em></noindent>",
      "<noindent><em>A curva na água não divide, não junta, só cerca o lugar sem nada<br />o pai de um lado, o filho do outro<br />um homem no meio<br />camisa aberta, pele branca, braço fino, boca seca<br />segurando o fio sem peso<br />a onda passa pela borda, desce pelo antebraço<br />cobre o risco deixado pela agulha<br />continua pelo mar até longe<br />a mão encontra a corrente, perde o contorno dos dedos, conserva o corte<br />o sal entra na pele, fica na madeira, seca na camisa<br />o barco inclina<br />a superfície abre uma passagem escura sob o casco</em></noindent>",
      "<noindent><em>O peixe não pesa mais.</em></noindent>",
      "<noindent><em>O barco sobe, desce, sobe<br />a madeira range sob os pés<br />o banco está vazio<br />o pão continua embrulhado, a garrafa pela metade, o chapéu na proa<br />uma gota cai do cotovelo e abre um círculo pequeno na superfície<br />outro círculo aparece perto do casco<br />mais adiante a água se levanta sem vento<br />dobra longa que acompanha o movimento do barco<br />o homem olha para o braço<br />o sal secou na pele, deixou um contorno branco junto ao pelo<br />a mesma linha que fica na madeira depois que a água baixa</em></noindent>",
      "<noindent><em>A mão permanece fechada<br />o fio escapa um pouco entre os dedos<br />torna a prender no corte do indicador<br />não está esticado nem solto<br />há só o peso distante, o puxão que não chega nem acaba<br />o pai está sentado na proa, o menino espera junto ao banco<br />alguém precisa cortar o pão<br />a água passa por baixo dos três<br />o corpo acompanha o barco, balança sem se levantar, sem sair do lugar<br />o fio atravessa a mão, atravessa o casco<br />desce pela água até o fundo onde o peixe ainda respira<br />o vento passa pela camisa aberta, a onda passa pelo ombro<br />a dobra que começa na manga segue até o horizonte<br />o sol bate no sal e deixa uma faixa clara sobre a superfície</em></noindent>",
      "<noindent><em>Doze.</em></noindent>",
      "<noindent><em>O pano do pão se move com o vento<br />o pão já não está dentro<br />o nó continua preso<br />a falha na aba do chapéu deixa entrar um pedaço de manhã<br />a mão procura a outra mão<br />encontra o fio</em></noindent>",
      "<noindent><em>Ainda não.</em></noindent>",
    ],
    connections: {
      sameMood: {
        type: "story",
        id: "a-cadeira-ainda-esta-de-pe",
        label: "Conto: A cadeira ainda está de pé",
      },
      contrast: {
        type: "story",
        id: "seis-e-quarenta-e-cinco",
        label: "Conto: Seis e quarenta e cinco",
      },
    },
  },
  {
    id: "duas-calcadas",
    title: "Duas calçadas",
    subtitle:
      "Três leituras num largo de chuva e raízes: um reencontro suspenso, uma casa que se esvazia e a vida que não chegou a acontecer.",
    bgMode: "rain",
    contentWarning: "",
    excerpt:
      "O calor chato do meio-dia pesa sobre a rua de ladrilho partido e sobrados com azulejos trincados, onde a sombra das mangueiras prende o bafo doce de folha podre e manga caída.",
    paragraphs: [
      "O calor chato do meio-dia pesa sobre a rua de ladrilho partido e sobrados com azulejos trincados, onde a sombra das mangueiras prende o bafo doce de folha podre e manga caída. Ela atravessa o largo com a sacola de algodão cru dobrada no braço, <em>a lancha largou o trapiche antes do sol,</em> desviando das raízes grossas que arrebentam o cimento e das poças da chuva da véspera sob as lonas baixas, <em>o motor bateu grosso no barro cinza até abrir uma fenda lisa na água doce,</em> enquanto lá no fim da travessa a baía cor de chumbo empurra o mormaço para dentro das portas sem fazer ruído de mar. Priprioca, alfavaca, pataqueira e breu.",
      "Na banca do fundo, entre o peixe salgado e a casca raspada, um homem amarra maços molhados com barbante pardo ao lado de garrafas de vidro escuro. Ela escolhe os ramos, <em>uma mão raspou a ferrugem dos pregos no sobrado vazio,</em> esmaga uma ponta úmida de folha entre o polegar e o indicador até a seiva verde escurecer a pele, <em>jogou cal grossa sobre o quadrado claro que o quadro deixou,</em> pergunta o preço sem erguer o rosto, <em>fechou as venezianas de madeira pesada por dentro,</em> e guarda o maço amarrado no fundo da sacola. Priprioca, alfavaca, pataqueira e breu.",
      "Ele sobe pela ladeira estreita que vem dos cais de pedra, trazendo um embrulho pardo debaixo do braço e uma camisa branca de manga dobrada até o cotovelo, <em>a agulha atravessou o tecido uma vez, deixou o botão preso por um resto de fio encardido,</em> um punho frouxo onde o botão pende. Reconhecem-se antes da palavra: o passo curto dele de quem ainda mede o liso das lajes molhadas, a barba mais fechada no queixo, <em>o pé da mesa arranhou as tábuas gastas de acapu na descida da escada,</em> a maneira de ela fechar os dedos sobre a alça de pano sem recuar a sombra. O ar embaixo das copas para de correr, grosso e quente contra a nuca.",
      "Os nomes saem baixos entre o estalo de uma porta de aço que se fecha e o baque de um caixote úmido no chão. Ele conta que voltou antes do inverno grosso e alugou os altos de uma casa atrás do largo, onde a maré cheia empurra cheiro de lodo e ferrugem para o quarto; <em>os nomes nos envelopes borraram na umidade da caixa de lata,</em> ela responde que mantém a chave do portão baixo de ferro trabalhado, duas travessas acima do bueiro grande, <em>as caixas amarradas desceram uma a uma até o pátio,</em> e quando a sacola resvala do pulso ele segura a alça sem pedir licença, o polegar passando devagar pela resina verde na pele molhada do dorso dela. Priprioca, alfavaca, pataqueira e breu.",
      "Andam juntos por entre as barracas de farinha-d'água e paneiros vazios sem nunca acertar o rumo. O sol some de uma vez atrás de um muro cinza que cresce sobre o rio, <em>a estrada de terra cortou a várzea longe da maré, folhas miúdas se juntaram no barranco e cobriram as marcas dos pneus,</em> as folhas pesadas ficam imóveis, de zinco, sem um arrepio de vento, <em>o cheiro de raiz úmida que ainda restava na pia secou junto ao ralo,</em> e uma ponta fina de pataqueira foge da sacola aberta e bate contra os nós dos dedos dele. Ele não recolhe a mão. O calor trava atrás dos olhos antes da queda da água.",
      "A chuva das duas desaba inteira, primeiro em baque grosso sobre o telhado de barro, depois em parede branca varrendo o paralelepípedo e engolindo os rostos do outro lado do largo. Os dois correm até caberem debaixo do ferro rendilhado de um café de esquina, <em>o portão da frente bateu duas vezes no ferrolho enferrujado,</em> ombro roçando ombro sob a goteira escura que derruba caroços roxos e folhas esmagadas dentro da vala, <em>a lona do caminhão estalou sobre as cadeiras empilhadas e a chuva comeu os rastros da pedra,</em> enquanto o vapor grosso sobe do chão quente e os respingos escurecem o antebraço descoberto dele, já riscado de verde. Priprioca, alfavaca, pataqueira e breu.",
      "Dentro, o vidro canelado embaça branco e o ventilador de parede gira devagar arrastando ar grosso de café coado no pano, madeira molhada e tinta velha. Sentam no balcão estreito de mármore lascado diante dos azulejos verdes fendidos, <em>uma xícara só ficou emborcada sobre a tábua seca da pia,</em> pedem dois copos americanos de café preto e um pão careca partido ao meio com manteiga derretida. Ela pergunta se ainda toma sem açúcar; ele confirma com a cabeça, <em>o bule de ágata esfriou no fogareiro apagado sem ninguém na cozinha,</em> e mesmo assim despeja uma colher cheia no próprio copo. O joelho dela encosta na barra úmida da calça dele e fica.",
      "Nenhuma janela abre na parede funda. O suor do vidro desce em riscos até manchar o guardanapo ralo sob o copo, <em>a mão assinou o fim do aluguel em papel carbono,</em> ela solta o barbante da sacola e pousa um único talo úmido de pataqueira entre os dois vidros quentes, <em>arrancou do prego a última folha do calendário,</em> e o cheiro fundo de raiz e mato molhado engole o amargor da torra e a maresia doce da rua. A mão dele descansa aberta a dois dedos do talo, o polegar apertando a fibra úmida do papel sem atravessar. Priprioca, alfavaca, pataqueira e breu.",
      "No meio da tarde as luzes amarelas dos sobrados acendem dentro da chuva que já afina sem cessar de todo. Ela pousa uma cédula dobrada junto ao pires de vidro, <em>o número antigo tocou no vazio até passar para a voz de um estranho,</em> ele deixa duas moedas escuras antes que ela retire a palma, <em>o casco da balsa abriu o banzeiro contra os troncos pretos da maré cheia,</em> o metal frio encosta na veia quente do pulso onde o verde da folha não saiu, demora ali mais tempo que a conta, e recua devagar. A chuva bate mais baixa nas calhas de folha-de-flandres.",
      "Na calçada o bafo da terra molhada sobe até o joelho onde a rua se parte sob o túnel das raízes: a travessa da esquerda desce reta para o gradeado da baía, a da direita galga as paredes caiadas rumo ao alto. Ele puxa para cima a manga dobrada do punho onde o botão pende e diz que qualquer tarde dessas aparece, <em>o fio branco solto foi varrido junto à cal seca para fora da soleira,</em> ela acena devagar sem largar a alça úmida nem marcar hora, <em>nenhuma carta voltou com nome escrito e nenhuma porta bateu em briga,</em> olhando os dois copos vazios atrás do vidro fosco. Não se beijam, não recuam, não atravessam.",
      "O sol fura as nuvens rasgado e branco, acendendo a pedra molhada e a névoa baixa que anda rente ao meio-fio. Ela atravessa para o outro lado do largo, as pontas da sacola esverdeadas, e some por trás de um muro de azulejos descascados, <em>a maré vazia largou o lodo grosso sobre os degraus de madeira,</em> enquanto ele fica parado na beira da guia vendo uma folha quebrada de pataqueira girar dentro da água suja até descer pelo bueiro rumo ao rio, <em>e o quarto de cima, já sem ninguém, guarda o mesmo cheiro da rua.</em> Priprioca, alfavaca, pataqueira e breu.",
    ],
    connections: {
      sameMood: {
        type: "story",
        id: "a-linha-de-dentro",
        label: "Conto: A linha de dentro",
      },
      contrast: {
        type: "story",
        id: "o-nome-dele",
        label: "Conto: O nome dele",
      },
    },
  },
  {
    id: "a-ultima-demao",
    title: "A última demão",
    subtitle:
      "Um homem pinta um quarto vazio e apaga, camada por camada, as marcas de uma infância que ainda permanece na parede e na pele.",
    contentWarning: "",
    excerpt:
      "O homem chegou pouco depois das oito. A casa estava vazia. Na cozinha havia uma torneira aberta, mas não saía água.",
    paragraphs: [
      "O homem chegou pouco depois das oito. A casa estava vazia. Na cozinha havia uma torneira aberta, mas não saía água. Ele deixou a lata no chão do quarto e procurou uma tomada para ligar a extensão. Antes de começar, mediu a parede.",

      "A fita da trena correu até o teto e voltou de uma vez, batendo na própria caixa. Três metros por dois e oitenta. A janela ficava à direita, estreita, com o trinco travado por uma camada velha de verniz. No teto havia apenas um fio desencapado. O homem encaixou o plugue da extensão na tomada baixa do canto, esticou o cabo até o meio da lona plástica e acendeu a luminária de garra que trouxera pendurada no balde. A luz fria pegou a parede inteira e mostrou uma rachadura perto da tomada, fina, subindo em zigue-zague até quase o interruptor.",

      "Puxou a chave de fenda do bolso e forçou a tampa da lata. O aro cedeu com um estalo seco. O cheiro da tinta no quarto fechado subiu imediato, denso, frio no fundo das narinas. Mexeu o fundo com um sarrafo de madeira até a massa ficar lisa, branca sem amarelado, e despejou um pouco na bandeja. A borda da lata respingou no polegar. Ele limpou no pano, mas ficou um filete duro sob a unha do polegar manchada de tinta.",

      "Deixou a janela fechada para não levantar poeira da rua. A folha da porta encostou até quase o fecho, presa por uma cunha de jornal. Antes de molhar o rolo, isolou o rodapé com fita crepe.",

      "Foi ao lado da dobradiça que ele reparou no batente. A madeira já recebera branco em outra época, agora puxado para o creme. Havia seis riscos horizontais de lápis alinhados numa mesma coluna, acima do rodapé. Datas miúdas em dois deles, pequenos traços soltos nos demais. O risco mais alto tinha o traço fundo e uma letra diferente, inclinada para a frente.",

      "O homem encostou o polegar no risco mais alto. A cabeça dela encaixava ali. Ela nunca ficava quieta; o lápis escorregava e ele tinha que segurar o queixo dela. No chão, junto ao rodapé, havia um toco de lápis. Ele guardou no bolso. Uma vez ela desenhou um risco no pulso dele com o mesmo lápis. Disse que era a altura dele. A ponta entrou um pouco; ficou um risco cinza debaixo da pele. Ele não apagou.",

      "O homem voltou à bandeja, passou o rolo na grade duas vezes e subiu até a tomada. A espuma correu macia sobre o reboco. Quando passou pela rachadura perto da tomada, o branco entrou apenas nos lábios da fenda; o risco escuro continuou por dentro. Com a trincha, recortou os cantos do teto e a quina junto à fita crepe.",

      "Levou o rolo até a porta. O barulho do rolo contra o batente era úmido e curto, um arrastar abafado que engrossava quando a haste metálica esbarrava no reboco. Desceu a espuma rente à madeira.",

      "Havia seis riscos no batente. O primeiro ficava perto do joelho, o segundo um pouco acima, o terceiro quase na altura da cintura. Uma criança crescia ali. O homem passou a mão sobre a parede e encontrou o pó que a tinta antiga deixava nos dedos. Também ele tinha crescido, embora não soubesse mais onde.",

      "A ponta do indicador ficou branca de cal. Ele passou os dedos na perna da calça e voltou a molhar o rolo. A tinta cobria os riscos, mas o grafite ainda atravessava por baixo, um cinza molhado subindo através do branco fresco. O cheiro da tinta no quarto fechado pesava mais perto da porta, pregava nos pelos do antebraço, entrava no colarinho úmido da camisa. O homem trabalhou sem pressa, cobrindo o vão inteiro da parede esquerda, depois o espaço estreito entre a janela e o canto, depois de novo o batente.",

      "O barulho do rolo contra o batente perdeu o som áspero e virou um estalo contínuo, líquido. O braço ia e voltava num arco largo. A espuma empapava a fenda fina das letras até o sete e o dois amolecerem embaixo da camada fria. Nas bordas, a primeira passada já começava a embaçar, perdendo o brilho de água. Uma casca clara endureceu em volta da unha do polegar manchada de tinta.",

      "Ele baixou a bandeja junto ao galão de água que deixara no canto, abriu a garrafa e bebeu um gole curto. O quarto devolvia o silêncio da casa. Da rua não chegava carro nem voz. A luz da luminária aquecia de leve a nuca.",

      "Quando encostou o polegar na parede perto do interruptor, a superfície já não melou o dedo. Apenas puxou um pouco a pele. O branco seco sobre a rachadura perto da tomada continuava aberto no meio. No batente, os seis traços estavam mais fracos, cinzentos, afogados em duas camadas de cal que ainda deixavam ver o tamanho exato de cada parada.",

      "Molhou o rolo outra vez.",

      "O rolo subiu pelo batente. A tinta entrou nos riscos, cobriu as datas, um sete, um dois, a letra pequena de quem ainda não alcançava a maçaneta. Mais uma vez. O braço subia. A parede subia. A altura ficava para trás, sempre um pouco acima da mão.",

      "Cada subida carregava o branco dos poros da madeira para o dorso do punho onde os pelos finos já endureciam da mesma cor da espuma o barulho do rolo contra o batente puxava o cinza para fora e enterrava o cinza outra vez. A tinta escorreu fina do aro do polegar sobre o cabo plástico. A camada mais nova ficava grossa nas quinas, tampando os sulcos fundos da ponta do lápis que marcara o risco alto.",

      "A tinta secava depressa naquela manhã. O homem molhou o rolo. A porta estava aberta, havia uma menina no quarto, os pés juntos, o lápis na mão. A marca seguinte ficava na altura do peito. Ele precisou se abaixar para alcançá-la.",

      "Os calcanhares encostados na madeira fria. A espinha reta contra a faixa ainda úmida. O rolo desceu pela dobra do ombro até a altura da orelha sem deixar gota, só o chiado grosso correndo rente ao cabelo preso. Ele ajustou a lâmina da palma sobre o topo da cabeça contra o batente o osso do pulso encostou na tinta fresca e saiu branco, sem dobrar o braço, a rachadura perto da tomada respirava atrás das costas enquanto a ponta cinza desenhava reto antes de parar.",

      "A letra inclinada subiu pela porta acima da maçaneta. Firme, mais alta que as outras, alguém apoiava a mão aberta acima do ombro para impedir o rosto de virar o cheiro da tinta no quarto fechado descia pela garganta e secava o lado de dentro da boca junto com o reboco da parede. Os poros da madeira enchiam devagar. Os poros do antebraço enchiam devagar. O mesmo pó branco quando a ponta seca do pincel arrastava na junta. A unha do polegar manchada de tinta raspou a borda da fita e alisou o excesso.",

      "A tinta puxava o braço. O braço encostava na porta onde os pés pequenos já não alcançavam o risco da cintura ele subiu outra vez a espuma no batente os seis riscos ficaram rasos dentro da mesma pele lisa e fosca, o sete sumiu antes do ombro, o dois sumiu debaixo do cotovelo, a mão dele desceu com o peso todo do rolo até o rodapé molhado.",

      "Mais uma passada. A janela não abriu. O ar branco dentro do quarto ficou pesado no centro do peito. Ele fechou o vão sobre o último rastro alto. O barulho do rolo contra o batente afinou até não fazer ruído de madeira, apenas espuma contra espuma, superfície alisando superfície.",

      "O rolo deitou na bandeja. Engordado de branco, imóvel.",

      "As bordas secam primeiro. O brilho encolhe para o meio da parede. Engole o cinza que restava.",

      "Onde havia joelho, fosco. Onde havia cintura, liso. Onde havia a letra pequena, nada além de relevo quase sem sombra.",

      "Os pés no papelão frio. A bota com respingo junto ao galão de água. O cheiro da tinta no quarto fechado parado entre os dentes e o teto.",

      "A luz da luminária cai reta sobre a tomada. A rachadura perto da tomada ainda parte o branco em linha preta. A tinta cobre a boca, fecha as bordas, deixa a fenda quieta lá dentro.",

      "Um risco no peito. Ele dobra os joelhos no chão vazio. Uma mão espalmada no topo da cabeça. A ponta do lápis corre firme, sem tremer, no vão frio do batente onde o ombro apoia para não crescer torto. A mão pequena segurava o lápis. A mão grande segurava a mão pequena. O queixo subia um pouco quando ela ria.",

      "Secou a dobradiça. Secou o cotovelo. As costas apoiadas não soltam mais pó. A pele do pulso puxa devagar, esticada pela camada fina que vai perdendo a água até ficar do tom da unha do polegar manchada de tinta.",

      "Um sete. Uma mão pequena. Uma mão grande. Madeira quente de tarde, madeira fria de oito da manhã. Tudo da mesma grossura. Fosco sobre fosco.",

      "Silêncio no batente. Nenhuma folha de papel. O quarto inteiro cabe numa cor só.",

      "Os pés juntos não deixam marca na tinta nova.",

      "Quando a tarde virou a luz da janela, o homem levantou. A parede estava inteira seca, branca sem emendas, sem cinza sob o batente. Só a rachadura perto da tomada seguia ali, fina e escura junto ao espelho plástico.",

      "Arrancou a fita crepe do rodapé em uma tira só e enrolou no punho. Desligou a extensão, guardou a luminária no balde e bateu a tampa da lata com o cabo da chave de fenda até vedar o aro. Dobrou a lona plástica devagar para não levantar o branco seco das dobras.",

      "Levou o balde e o galão de água até a pia da cozinha. A torneira continuava aberta e seca. Girou o registro uma vez; saiu apenas um sopro oco de ferro. Despejou água do galão sobre as próprias mãos dentro da cuba de inox.",

      "A água correu leitosa para o ralo. A tinta saiu das palmas, dos vãos entre os dedos, dos pelos do antebraço. A unha do polegar manchada de tinta segurou o branco fundo no canto, sem ceder.",

      "Na pele clara da parte de dentro do pulso esquerdo ficou um risco cinza. Fino, horizontal, mais grosso numa das pontas.",

      "O homem esfregou o traço com a ponta do polegar molhado. Uma vez. Outra vez. A água já descia limpa pelo braço. O risco não saiu.",

      "Fechou o galão, pegou a lata e a lona dobrada. No corredor, parou um instante diante do quarto vazio. Antes de girar a maçaneta, encostou a mão aberta contra o batente branco, na altura dela. A tinta estava fria e já não passava para os dedos. A mão desceu e encontrou o pulso.",

      "Puxou a porta até o trinco fechar.",
    ],
    connections: {
      sameMood: {
        type: "story",
        id: "a-cadeira-ainda-esta-de-pe",
        label: "Conto: A cadeira ainda está de pé",
      },
      contrast: {
        type: "story",
        id: "seis-e-quarenta-e-cinco",
        label: "Conto: Seis e quarenta e cinco",
      },
    },
  },
];

export const SECRET_ARCHIVES = [
  {
    id: "bastidores-cadeira",
    title: "Nota de leitura · A cadeira ainda está de pé",
    unlockHint:
      "Conclua a leitura do conto 'A cadeira ainda está de pé' para liberar esta nota.",
    requirement: { specificWorkId: "a-cadeira-ainda-esta-de-pe" },
    context: "Memória, objetos e ausência",
    image: "",
    paragraphs: [
      "A ideia inicial veio de um microconto que li nas redes sociais, sobre uma arma que parecia falhar. Ficou guardada comigo por um tempo, até cruzar com outra história. O restante nasceu aos poucos, em torno de uma cadeira, um piano e algumas lembranças que eu não queria organizar demais.",
    ],
  },
  {
    id: "bastidores-seis-quarenta-e-cinco",
    title: "Nota de leitura · Seis e quarenta e cinco",
    unlockHint:
      "Conclua a leitura do conto 'Seis e quarenta e cinco' para liberar esta nota.",
    requirement: { specificWorkId: "seis-e-quarenta-e-cinco" },
    context: "Cotidiano e passagem do tempo",
    image: "",
    paragraphs: [
      "Queria escrever sobre uma cena que quase ninguém repara: alguém varrendo a calçada todas as manhãs. O conto ganhou forma quando percebi que o narrador podia passar de observador a responsável pelo mesmo gesto, sem precisar anunciar essa virada. O horário acabou dando nome à história.",
    ],
  },
  {
    id: "bastidores-rosa",
    title: "Nota de leitura · A rosa de Rosa",
    unlockHint:
      "Conclua a leitura do conto 'A rosa de Rosa' para liberar esta nota.",
    requirement: { specificWorkId: "a-rosa-de-rosa" },
    context: "Percepção, perda e repetição",
    image: "",
    paragraphs: [
      "O desafio era escrever pela perspectiva de uma flor sem transformá-la em uma pessoa disfarçada. Não queria que ela entendesse a morte, a saudade ou a ausência. Queria que percebesse apenas o que estava ao seu alcance: a água, as mãos, a tesoura, as pétalas. Foi dentro desse limite que o texto tomou forma.",
    ],
  },
  {
    id: "bastidores-linha-de-dentro",
    title: "Nota de leitura · A linha de dentro",
    unlockHint:
      "Conclua a leitura do conto 'A linha de dentro' para liberar esta nota.",
    requirement: { specificWorkId: "a-linha-de-dentro" },
    context: "O homem, o peixe e o mar",
    image: "",
    paragraphs: [
      "A imagem inicial veio do quadro na sala do psicólogo em Gênio Indomável. O homem no barco parece se misturar ao mar, mas ainda podemos reconhecê-lo. Quis trazer essa imagem para o conto.",
      "Enquanto escrevia, pai e filho foram aparecendo na mesma pescaria. A linha acabou ligando os três, até já não ser possível distinguir de quem eram as mãos e o corpo dentro da água.",
    ],
  },
  {
    id: "bastidores-duas-calcadas",
    title: "Nota de leitura · Duas calçadas",
    unlockHint:
      "Conclua a leitura do conto 'Duas calçadas' para liberar esta nota.",
    requirement: { specificWorkId: "duas-calcadas" },
    context: "Três histórias na mesma página",
    image: "",
    paragraphs: [
      "A ideia veio de ouvir Scarborough Fair/Canticle como duas histórias acontecendo ao mesmo tempo. Quis experimentar isso no conto: uma história fora dos itálicos, outra dentro deles e uma terceira formada pelas duas.",
      "As duas primeiras contam um reencontro e uma partida. A terceira é a vida que os dois poderiam ter dividido. As ervas da música deram lugar à priprioca, à alfavaca, à pataqueira e ao breu, plantas da paisagem do conto.",
    ],
  },
  {
    id: "caderno-poetica",
    title: "Caderno · Formas, ritmos e temas",
    unlockHint:
      "Leia 3 poemas no baralho ou na estante para liberar este fragmento.",
    requirement: { minWorksRead: 3 },
    context: "Notas sobre poesia",
    image: "",
    paragraphs: [
      "Nunca consegui me prender a uma única forma. Às vezes começo com uma métrica em mente; em outras, o ritmo aparece enquanto escrevo, e não faço questão de contrariar. Gosto de testar estruturas diferentes, mesmo sem saber de início onde vão dar.",
    ],
  },
];
