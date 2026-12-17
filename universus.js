// RPG Universus – dados iniciais (modelo base de ficha + personagens da pasta "Heróis do Acaso").
const SKU = [['Atacar(espadas)','FOR'],['Atacar(socos)','FOR'],['Atacar(foices)','FOR'],['Atacar(machados)','FOR'],['Atacar(martelo)','FOR'],['Atacar(mangual)','FOR'],['Atacar(facas)','FOR'],['Atacar(cajados)','FOR'],['Atacar(lanças)','FOR'],
 ['Atacar(armas especiais)','FOR ou outro atributo da arma'],['Atirar(armas de fogo)','DES'],['Atirar(arcos)','DES'],['Atirar(balestras)','DES'],['Atirar(explosivos)','DES'],['Atirar(tecnologias)','INT'],['Arremessar','FOR'],
 ['Acrobacia','DES'],['Arcanismo','MAG'],['Atletismo','FOR ou VIG'],['Atuação','CAR'],['Enganação','CAR'],['Furtividade','DES'],['História','INT'],['Intimidação','CAR'],['Intuição','INT'],['Investigação','INT'],
 ['Lidar com animais','CAR'],['Medicina','INT'],['Percepção','INT'],['Persuasão','CAR'],['Prestidigitação','INT ou DES'],['Profissão','Depende da profissão'],['Sobrevivência','INT'],['Tática','INT']];
const GROUPS = ['Espécie/Talento','Classe/Trilha','Divindades','Técnicas de Combate','Modificação Corporal','Características de Anatomia'];
const skills = vals => SKU.map(([n, a]) => ({ n, a, v: String(vals[n] ?? '0') }));
const ab = (g, n, t) => ({ g, n, t });

const KIRA = {
  id: 'u1', n: 'Kira', sub: 'Filho das Estrelas', x: 4, y: 5, hp: 57, max: 85, c: '#b83227', o: '', on: false, z: 1, lr: 5, cb: true, pc: true, grp: 'Heróis do Acaso', theme: 'herois', img: '/img/u_kira.png',
  s: {
    idade: '156 Anos', altura: '1.91m', gen: 'Masculino', esp: 'Viltrumita/Andróide', cl: 'Combatente Berserker', tal: 'Lutador', deu: 'Satan',
    amb: 'Realizar o Pacto para trazer eles de volta', link: '',
    lv: 8, san: [32, 32], pe: [1, 1], pm: [1, 1],
    def: '20 (25 com algum parceiro por perto)', esq: '22',
    rd: '20 físico (15 com algum parceiro por perto) (20 em frenesi, 25 com algum parceiro por perto)', ini: '', mov: '18 fts', cred: 250, pa: 5,
    at: [4, 2, 3, 0, 2, -1],
    sk: skills({ 'Atacar(espadas)': '0+3+5', 'Atacar(socos)': '10+3+5+5', 'Atacar(foices)': '0+3+5', 'Atacar(machados)': '0+3+5', 'Atacar(martelo)': '0+3+5', 'Atacar(mangual)': '0+3+5', 'Atacar(facas)': '0+3+5',
      'Atacar(cajados)': '0+3+5', 'Atacar(lanças)': '0+3+5', 'Atacar(armas especiais)': '5+3+5', 'Arremessar': '5+3(+1D)', 'Acrobacia': '10', 'Atletismo': '5+3(+1D)', 'Atuação': '5', 'Enganação': '5',
      'Furtividade': '5', 'Intimidação': '5', 'Intuição': '5', 'Lidar com animais': '5', 'Persuasão': '5' }),
    cap: '2/9',
    eq: [
      { n: 'Punhos de Tetramando', k: 'item', dm: '', cr: '', tp: '', md: '', t: '(Pesa 2). Seus ataques desarmados passam a causar 1d8 pontos de dano de Sangue. (Já está no dano ali.) Sempre que acerta um ataque desarmado, pode fazer outro ataque desarmado contra o mesmo alvo, pagando 5 PE por cada ataque já realizado no turno. Ou seja, pode fazer o primeiro ataque extra gastando 5 PE, um segundo ataque extra gastando mais 10 PE e assim por diante, até errar um ataque ou não ter mais pontos de esforço.' },
      { n: 'Socos com Punhos Tetramando', k: 'arma', dm: '1d8+1d8(sangue)+25+FOR', cr: '20xMax', tp: 'Impacto', md: 'Cruel', t: '' },
      { n: 'Socos com Punhos Tetramando (FRENESI)', k: 'arma', dm: '1d8+1d8(sangue)+45+FOR', cr: '20xMax', tp: 'Impacto', md: 'Cruel', t: '' },
      { n: 'Socos com Punhos Tetramando (FRENESI) (METADE DA VIDA)', k: 'arma', dm: '3d8+1d8(sangue)+45+FOR', cr: '20xMax', tp: 'Impacto', md: 'Cruel', t: 'Obs: o teste de acerto nessa forma: 3d20+38' }
    ],
    ab: [
      ab(0, 'Mão Pesada', 'Você recebe +5 em rolagens de dano com ataques corpo a corpo.'),
      ab(0, 'Adaptação Viltrumita', 'Uma quantidade de vezes totais em sua vida igual a um quinto do seu nível após entrar Morrendo Grave ou sofrer uma Consequência Grave (Perder um Membro) pode escolher um desses bônus:\n● Receber seu Nível de RD física. (1)\n● Receber seu Nível em alguma Barra (PV ou PE).\n● Receber +2 em um Atributo (menos MAG) a sua escolha. (2)\n● Receber um oitavo+2 do seu nível em 1d4 perícias.\n● Receber um sexto do seu nível em defesa.\nCada vez que escolhe o mesmo bônus para a mesma coisa (por exemplo aumentar 2x o atributo FOR) o bônus é reduzido em um quarto ou pela metade caso não seja possível retirar um quarto.'),
      ab(0, 'Energia Infinita', 'Você possui um estoque de energia infinito, provido de si mesmo. Seus PMs e PEs se tornam 1, porém você não gasta mais PM ou PE em qualquer habilidade que gastam eles. Entretanto, caso seus PM ou PE foram para 0 de alguma forma alternativa, você entra na condição Inconsciente por 1d8+2 rodadas.'),
      ab(0, 'Fisionomia Viltrumita (FOR)', 'Você é um ser das estrelas, alguém muito mais forte que um ser humano comum. Você recebe as características de anatomia: sobreviver no vácuo, capacidade de voo (sem gastar PM), carapaça mutante e prender a respiração, além de receber +3 em todos os testes de um atributo físico à sua escolha.'),
      ab(0, 'Sina de Viltrum', 'Por ser um Viltrumita, você é fadado a servir as vontades do império ou será jurado de morte pelo mesmo. Caso o Império Viltrumita descubra você, eles irão te perseguir a todo o custo, para convencer você a se aliar a eles ou caso o contrario lhe matar, e caso um ser que saiba sobre o império descubra que você é um Viltrumita você recebe desvantagem e -20 em testes de carisma (menos pra assustar ou intimidar) mas pode convencê-lo que você não faz parte do império ou é um ser benevolente assim perdendo o debuff.'),
      ab(0, 'Vontade de Androide', 'Sua mente é facilmente controlada, afinal ela foi projetada para isso. Você falha em todos os testes que envolvam sua mente ou manipulação de algo exterior, além que caso sua sanidade chegue, você não ganha nenhuma insanidade que nem as outras raças, mas sim é desligado permanentemente, como se morresse. Ganham a Característica de Anatomia Artificial.'),
      ab(1, 'Ataque Especial', 'Quando faz um ataque, você pode gastar 5 PE para receber +5 no teste de ataque ou na rolagem de dano. Conforme avança de nível, a cada 5 níveis você pode gastar +3 PE para receber mais bônus de +5. Você pode aplicar cada bônus de +5 em ataque ou dano. Por exemplo, no nível 15, você pode gastar 11 PE para receber +5 no teste de ataque e +10 na rolagem de dano.'),
      ab(1, 'Músculos Calejados (Efeito Passivo)', 'Ao comprar essa habilidade, você passa a somar sua força no ganho de vida por nível. A partir do nível 10 soma metade da força no resultado de testes baseados em VIG.'),
      ab(1, 'Só se aprende com a dor (Efeito Passivo)', 'Ao comprar essa habilidade, a cada efeito negativo que você tiver no seu personagem durante o combate, o dano dos ataques do personagem aumenta em +1D de dano. E ganha +1D de dano também ao estar com metade da vida máxima.'),
      ab(1, 'Frenesi de Combate', 'Os Berserkers entram em um estado de frenesi, permitindo-lhes superar suas limitações físicas normais e lutar com uma intensidade esmagadora.\nNível 1 - Gastando 5 PE, pode ativar o modo de Frenesi, que dura 1d4 rodadas onde você só poderá causar ataques, não podendo usar qualquer perícia mental ou magias. Os seus ataques passam a dar +3 no acerto e +5 no dano.\nNível 2 - Gastando 5 PE, pode ativar o modo de Frenesi, que dura 1d4 rodadas onde você só poderá causar ataques, não podendo usar qualquer perícia mental ou magias. Os seus ataques passam a dar +5 no acerto e +10 no dano.\nNível 3 - Gastando 5 PE, pode ativar o modo de Frenesi, que dura 1d4 rodadas onde você só poderá causar ataques, não podendo usar qualquer perícia mental ou magias. Os seus ataques passam a dar +8 no acerto e +15 no dano.\nNível 4 - Gastando 8 PE, pode ativar o modo de Frenesi, que dura 1d6 rodadas onde você só poderá causar ataques, não podendo usar qualquer perícia mental ou magias. Os seus ataques passam a dar +10 no acerto, +20 no dano e +20 de vida temporária.\nNível 5 - Gastando 8 PE, pode ativar o modo de Frenesi, que dura 1d8 rodadas, onde você só poderá causar ataques, não podendo usar qualquer perícia mental ou magias. Os seus ataques passam a dar +12 no acerto, +25 no dano, +40 de vida temporária e fica imune a qualquer condição por 1d4 rodadas.'),
      ab(1, 'Resistência à Dor', 'Durante o frenesi, eles podem ignorar ferimentos e continuar lutando, muitas vezes se recuperando rapidamente de ferimentos graves.\nNível 1 - Enquanto estiver com o Frenesi de Combate ativo, ganhará 5 de RD a todos os danos físicos. Isso inclui corte, balístico, impacto, perfurante e etc…\nNível 2 - Enquanto estiver com o Frenesi de Combate ativo, ganhará 10 de RD a todos os danos físicos. Isso inclui corte, balístico, impacto, perfurante e etc…\nNível 3 - Enquanto estiver com o Frenesi de Combate ativo, ganhará 15 de RD a todos os danos físicos. Isso inclui corte, balístico, impacto, perfurante e etc…'),
      ab(1, 'Arma Mortal', 'Sua arma se torna uma forma mais rápida de destruir seus oponentes impiedosamente, só mais uma ferramenta para a máquina de sangue e dor que você é.\nNível 1 - Gastando 3 PE pode fazer sua arma aumentar 1D no dano dela.\nNível 2 - Gastando 5 PE pode fazer sua arma aumentar 2D no dano dela.\nNível 3 - Gastando 8 PE pode fazer sua arma aumentar 3D no dano dela.'),
      ab(2, 'Força Bruta', 'Ao realizar um ataque corpo-a-corpo e estiver com metade ou menos da vida recebe +5 em teste de ataque e +1d de dano, além de quando fizer um teste com a perícia FOR que não seja de ataque recebe +1D.'),
      ab(3, 'Ataque Bruto', 'Você pode escolher abandonar suas defesas para focar na ofensiva. Ao realizar um ataque você pode decidir realizá-lo de maneira bruta, sem pensar muito. Você recebe +10 no acerto e +10 no dano, mas sua defesa diminui em 10, até o começo do seu próximo turno.'),
      ab(3, 'Não me ajoelho', 'Uma vez por cena, quando você for chegar a 0 pontos de vida e entrar em morrendo, você pode escolher se manter de pé e curar em 1d10+VIG de vida. Caso o dano fosse suficiente para deixar você em morrendo grave, você apenas resiste e fica com 1 de vida, caindo em morrendo com -30 de vida na próxima vez que entrar em morrendo.'),
      ab(4, 'Armadura do Berserk', 'Peitoral que fornece +5 de defesa e +5 de redução de dano, toda vez que estiver ao lado de um companheiro, ele recebe um escudo temporário de +5 de defesa e redução de dano mas precisa ficar ao lado dele por 2 rodadas para ele obter essa vantagem; ao sair do lado dele ele fica por 1 rodada.'),
      ab(5, 'Prender a Respiração', 'Você pode prender sua respiração por até 1 hora e não precisa fazer testes para mantê-la ao receber danos.'),
      ab(5, 'Sobreviver no Vácuo', 'Você é um ser das estrelas, pode aguentar a pressão do espaço e de grandes profundidades, assim como segurar o fôlego por muito tempo, assim podendo sobreviver no vácuo do Espaço e nas profundezas abissais do oceano.'),
      ab(5, 'Carapaça Mutante', 'Uma carapaça cobre o seu corpo, sendo uma mutação bizarra, mas resistente. Você recebe redução de dano contra danos físicos igual a um quarto do seu nível; no nível 10, você recebe imunidade a um tipo de dano físico à sua escolha.'),
      ab(5, 'Capacidade de Voo', 'No seu corpo, repousa uma capacidade de voo, que com um estímulo de mana se torna ativa. Você pode gastar 0 PM para receber 25 fts de movimento de voo até o final do seu turno.')
    ],
    mods: [{ n: 'Domínio em arma (Atacar socos)', t: 'Escolhe uma perícia de ataque, ao fazer testes dessa perícia recebe um bônus de +5.' }], modcap: '1/4',
    mg: [], mgdt: '', mgnote: 'hehehe nao tengho',
    bio: `Um acordo, a merda de um acordo. É uma das poucas coisas que me vêm à mente toda vez que tento lembrar do passado. Às vezes me pego refletindo se abandonar o império foi uma boa ideia mesmo. Mas quando lembro do sorriso dele e dos nossos filhos, tudo parece se alinhar. Mas agora, tudo isso é apenas a nostalgia afetando minha mente. As coisas vão se resolver quando eu encontrar ele e realizar a minha parte do acordo. Nada disso vai ser em vão.

Quando cresci e tive que lidar com a maioridade no meu planeta não foi fácil, principalmente quando seu pai é um dos melhores guerreiros do planeta. Quase morri, mas vendo eu lutar com todas as minhas forças e vontade que me restava no corpo, meu pai percebeu que eu era forte. Pelo menos era o que ele achava. Meus ferimentos eram graves, quase resultando na minha morte, mas Kento, meu melhor amigo da época, me ajudou a me recuperar rapidamente. Nesse meio tempo onde ele ficou me cuidando, fomos ficando cada vez mais próximos e mais íntimos. Quando menos vimos, estávamos nos beijando e dormindo na mesma cama. Tinhamos que manter isso escondido, já que nossa raça priorizava apenas a progressão do império, um relacionamento Homossexual apenas regrediria o império. Kento e eu íamos toda hora em missões juntos, a nosso pedido. Os superiores permitiam, já que ambos eram extremamente bons no que faziam e sempre cumpriam as ordens, mas nós só queríamos ficar juntos mesmo, muitas vezes fugindo um pouco das aniquilações para dar uns pegas. Kento não gostava muito de fazer as aniquilações, sentia simpatia por aquelas outras raças que eliminamos. Eu não conseguia entender ele, mas compreendia seus sentimentos. Um dia, em uma dos genocídios, encontramos uma pequena Anodita, órfão e perdida naquele planeta, Kento na hora, quis ajudar ela a sobreviver, eu mesmo achando que não seria uma boa ideia, ajudei ele a encobrir ela e levarmos ela de volta a Viltrum, escondendo ela na casa de Kento. Ficamos um bom tempo cuidando dela e acabamos nos apegando, se tornando uma família de verdade. O nome que Kento deu a ela foi Kai. Um dia quando voltei de uma missão solo cansativa, fui direto ver o amor da minha vida, apenas para encontrar ele caído, quase morto e meu pai agarrando Kai. Me desesperei na hora, não sabia o que fazer e apenas segui meus instintos, parti pra cima do meu pai com tudo. Lembro de me encontrar no chão segundos depois com um buraco no coração e ferimentos que sei que cuidados normais não ajudariam. Além disso, via meu pai tirando os resquícios da vida do meu namorado e mais nada depois disso. Quando acordei, estava com partes de metal no meu corpo e um olhar de decepção vindo do meu pai.`,
    frag: `“1° role q eu dei com os cus doces”\n\n“Uma criança, querendo ficar com os brinquedos da escolinha para somente ele\neu, sem ter noção, subi em um escorregador\nquando estava descendo, eu nem consegui ver ou notar, mas, as mãos dele, com uma bola de areia, na frente\nele encheu meus olhos, boca, nariz de areia, eu não conseguia mais respirar ou enxergar, e eu sentia a areia em meus olhos, ela não queria sair”`
  }
};

const ESME_RALDA = {
  id: 'u2', n: 'Esme Ralda', sub: 'Fusão Luminosa', x: 6, y: 5, hp: 89, max: 89, c: '#2e8b57', o: '', on: false, z: 1, lr: 5, cb: true, pc: true, grp: 'Heróis do Acaso', theme: 'herois', img: '/img/u_esme_ralda.png',
  s: {
    idade: '167', altura: '2,01', gen: 'Indefinido/pronome feminino', esp: 'Gem', cl: 'Especialista Assassino', tal: 'Experimento', deu: 'Ateísmo',
    amb: '???', link: '',
    primalOn: false, lv: 10, san: [50, 50], pe: [91, 91], pm: [20, 20],
    def: '28', esq: '34', rd: '4 geral', ini: '+3', mov: '22 ft', cred: 2055, pa: 0,
    at: [1, 3, 3, 4, -1, 1],
    sk: skills({ 'Atacar(armas especiais)': '10 + 10', 'Acrobacia': '6 + 6', 'Arcanismo': '10', 'Atletismo': '10', 'Furtividade': '15+4',
      'Intuição': '5', 'Investigação': '5', 'Medicina': '5', 'Percepção': '10', 'Persuasão': '0 (-1D)', 'Prestidigitação': '5 (-1)', 'Sobrevivência': '5', 'Tática': '5' }),
    cap: '2/6',
    eq: [
      { n: 'Garras Louva-Deus Luminosa', k: 'arma', dm: '8d10', cr: '18x3', tp: 'Cortante', md: 'Beskar(+2 no ataque e em CAR), Assassina, Maciça e Precisa', t: '' },
      { n: 'Garras Louva-Deus Luminosa (Furtiva)', k: 'arma', dm: '10d10+3d10+25', cr: '11x4', tp: 'Cortante', md: 'Beskar, Assassina, Maciça, Precisa, deixa cego', t: 'Dano crítico: 40d10+3d10+25' },
      { n: 'Placas Reforçadas', k: 'item', dm: '', cr: '', tp: '', md: '', t: '(Fluida: +3 em Iniciativa, fluida +2 DEF) (Pesa 1,5): Fornece +6 na defesa e 3 de penalidade.' },
      { n: 'Máscara de Gás', k: 'item', dm: '', cr: '', tp: '', md: '', t: '(Pesa 0,5): Fornece +10 em testes de Atletismo contra efeitos que dependam de respiração.' }
    ],
    ab: [
      ab(0, 'Mutação (Assimilação Vibracional)', 'Você recebe resistência a dano 4 e Característica de Anatomia ou uma Modificação Corporal à sua escolha. Entretanto, sofre −1D em Persuasão.'),
      ab(0, 'Arma Gem', 'Gems possuem uma arma natural que elas invocam de acordo com sua personalidade e na qual combinaria mais com sua pedra. Escolha qualquer arma (exceto armas de fogo, explosivas ou especiais) para ser sua arma natural onde a cada 3 níveis o dano da arma aumenta em um passo de dano.'),
      ab(0, '"Feita de amor"', 'Gems tem capacidade de se fundir com outra para se fortalecerem ou apenas demonstrar um ato grande de amor. Ao se fundir com uma outra Gem do mesmo tipo que o seu, seus atributos e perícias duplicam. Caso seja uma gem de outro tipo, os bônus são definidos pelo mestre de acordo com a fusão.'),
      ab(0, 'Seres Iluminados', 'As Gems são seres feitos de pura luz sustentado por sua pedra e por isso não precisam de outras necessidades de outras raças como comer ou consumir líquidos. Gems são imunes a condições físicas, porém as condições mentais causam o dobro de efeito. Além de que caso tome metade de sua vida em um ataque, a Gem "pufa" e fica desacordada por 1d4+1 rodadas. Outro detalhe também que as Gems ao ficarem com 0 de vida não entram em morrendo, mas sim apenas viram a sua pedra, onde o inimigo precisa gastar uma ação padrão para destruir a pedra e matar a Gem permanentemente (para a Gem voltar a sua forma de luz, ela precisa receber qualquer tipo de cura externa ou espera por 1d4+1 rodadas ou mais a critério do mestre do quão grave foi o estrago).'),
      ab(1, 'Eclético', 'Quando faz um teste de uma perícia, você pode gastar 4 PE para receber +5 nesta perícia.'),
      ab(1, 'Crítico Fatal (Efeito Passivo)', 'Ao usar o ataque furtivo aumenta a chance de crítico em +1 para cada nível de ataque furtivo que você tenha, caso sua arma esteja envenenada aumenta a chance de crítico em 2.'),
      ab(1, 'Ataque Furtivo', 'Você acerta alvos os quais você tenha alguma vantagem sofrem dano aumentado.\n1° Nível: Ao atingir um com um ataque corpo a corpo ou em alcance de 20ft que esteja: agarrado, desprevenido ou caído o alvo sofre 1d4 de dano adicional.\n2° Nível: Ao atingir um com um ataque corpo a corpo ou em alcance de 25ft que esteja: agarrado, desprevenido ou caído o alvo sofre 2d6 de dano adicional.\n3° Nível: Ao atingir um com um ataque corpo a corpo ou em alcance de 30ft que esteja: agarrado, desprevenido, caído, cego ou exposto o alvo sofre 3d8 de dano adicional.'),
      ab(1, 'Manuseamento Perspicaz', '1 Nível: Penalidades de armaduras e equipamentos são reduzidas em 1 e causa +2 de dano por equipamento modificado ou equipamento especial quando dá um ataque furtivo limitado por metade do seu nível.\n2 Nível: Penalidades reduzidas em 2 e causa +5 de dano.\n3 Nível: Penalidades reduzidas em 4 e causa +10 de dano.'),
      ab(1, 'Dos Assassinos (Níveis 1 a 5)', 'Você é um assassino treinado e que já realizou diversas missões assim aprimorando tanto o seu manuseio de equipamentos quanto os próprios equipamentos.\n1° Nível: Aprende 1 técnica de Combate, recebe 1 modificação gratuita e ataque extra com arma de uma mão gastando movimento e 12 PE.\n2° Nível: +1D de dano com armas de uma mão.\n3° Nível: +1 técnica de Combate, +2 modificações gratuitas, 2º ataque extra (+12 PE), +1D de dano e 15 PE aplica condição física no crítico/furtivo.\n4° Nível: 2º ataque extra (+10 PE), +2D de dano, margem de ameaça +2, 20 PE aplica 2 condições físicas.\n5° Nível: +1 técnica de Combate, +1 modificação gratuita, +3D de dano, multiplicador +1x, margem +2, 80 PE aplica 5 condições físicas ou mentais.'),
      ab(2, 'Foda-se o panteão', 'Você ganha +1 PE por nível para cada pessoa no seu grupo (jogadores) que acredita em qualquer deus.'),
      ab(2, 'Ignorante não, real sim', 'Você ganha +1D de dano contra aqueles que adoram qualquer deus.'),
      ab(3, 'Ataque de Oportunidade', 'Se algum inimigo se mover perto de você (adjacente), você pode gastar 8 PE para atacar esse ser que se moveu. Caso seu ataque erre, você perderá a sua ação de movimento na próxima rodada.'),
      ab(3, 'Não me ajoelho', 'Uma vez por cena, quando você for chegar a 0 pontos de vida e entrar em morrendo, você pode escolher se manter de pé e curar em 1d10+VIG de vida. Caso o dano fosse suficiente para deixar você em morrendo grave, você apenas resiste e fica com 1 de vida, caindo em morrendo com -30 de vida na próxima vez que entrar em morrendo.'),
      ab(3, 'CAPOEIRA (Golpe de manobra / Gingado / Esquivo e te desarmo)', 'Golpe de manobra: Ao realizar um ataque contra qualquer alvo ganha uma ação de movimento.\nGingado: Gire um teste de destreza com acrobacia contra inteligência com percepção, caso o inimigo falhe, seus ataques viram ataques surpresa.\nEsquivo e te desarmo: Ao desviar de um ataque, gaste 9 de PE para dar um ataque contra a arma do usuário (força + atletismo ou destreza + acrobacia); caso falhe você lança a arma a 9 + FOR ft.'),
      ab(4, 'Assimilação Vibracional', 'Pernas que fornecem +4 em furtividade e +6 em Acrobacia. Elas te deixam razoavelmente mais rápidas permitindo que tenha +1 de DES e permite atravessar objetos.'),
      ab(4, 'Sandevistan', 'Ao ativar o Sandevistan, você recebe um turno inteiro (todas as rodadas de todos os inimigos que estiverem na cena) para você mesma, porém, caso tenha menos de 3 oponentes, você recebe fixamente 5 turnos a mais. Durante esses turnos todos os ataques são considerados desprevenidos e possuem a margem de ameaça aumentada em 2. Entretanto, no final que você usa essa modificação, você puffa por 1d4+Número de rodadas que realizou com o Sandevistan ligado. Ainda recebe +5 nas iniciativas. Você só pode usar essa modificação uma vez por semana.'),
      ab(4, 'Incremental', 'Um chip que adiciona um segundo processador e uma mini IA em seu cérebro para auxiliá-lo a pensar rápido e fazer melhores escolhas. Recebe +2 em INT ou CAR a sua escolha.'),
      ab(4, 'Natural Potence', 'Um implante posto em uma arma natural para fortalecê-la, o dado de dano dela sobe em um (d4->d6->d8...) e pode escolher qualquer tipo de dano (menos verdadeiro) para sua arma natural.'),
      ab(5, 'Arma Natural', 'Com uma fisionomia estranha, seu corpo recebe uma arma natural. Ela pode usar tanto força quanto destreza no teste e nos cálculos, tem como dano Xd4, onde X é igual a metade do seu nível, crítico 2x e você escolhe entre um dos danos físicos para causar.')
    ],
    mods: [
      { n: 'Vida Extra', t: 'Recebe +4 PV por nível.' },
      { n: 'Perícias As. (Furtividade e Percepção)', t: 'Escolhe um número de perícias igual ao seu bônus de intelecto para elas serem aumentadas em +5, essas perícias não podem ser de ataque ou resistência, com esse bônus as perícias podem ultrapassar o seu limite natural.' },
      { n: 'Domínio em arma (Armas Especiais)', t: 'Escolhe uma perícia de ataque, ao fazer testes dessa perícia recebe um bônus de +5.' },
      { n: 'Maestria em arma', t: 'Armas que se apliquem em seu Domínio em arma recebem +1d de dano e o bônus no teste se torna +10.' },
      { n: 'Renda Extra', t: 'Ganha o dobro do dinheiro inicial que recebe pela sua classe e passa a receber +250 créditos por nível, e aumenta o dinheiro recebido por realizar missões em 10%.' }
    ], modcap: '5/5',
    mg: [], mgdt: '', mgnote: '“O amor é a arma mais poderosa que existe — silenciosa, precisa, devastadora — mas quando você abandona quem é para executar seu golpe com perfeição, não é o outro que você destrói… é a própria essência do sangue que te mantém viva.”',
    bio: `O nome Esme Ralda e meu corpo diferente das outras são umas das poucas coisas que carrego comigo desde minha criação em Homeworld. Aquele lugar barulhento e com todas aquelas luzes brilhando sempre trazem aquele ser… Mas meu passado não importa no momento, preciso sentir aqueles sentimentos denovo, denovo e denovo. O sangue escorrendo em minhas mãos e rosto é algo indescritível. O prazer a cada assasinato sempre melhor e mais violento que o outro. Porém, uma única regra me vem à cabeça toda vez que penso em matar alguém. A minha vítima deve ser apenas aquelas que cometeram algum ato profano.

No planeta natal, lembro de quando estava ainda em treinamento pelas Diamantes e aperfeiçoando minha agilidade em combate, fui surpreendida com uma aparição repentina de um homem, com roupas de cores extravagantes e uma máscara, mesmo com essa extravagância, ele ainda parecia ser quase invisível quando quer. Ele estava conversando com as Diamantes sobre alguma coisa que não conseguia ouvir, porém, depois de um tempo, eles começaram a discutir e elas expulsaram esse homem do planeta. Após isso, lembro de começar outras daquelas malditas seções infernais…

Mais um alvo, mais uma cabeça cortada. O trabalho continua cada vez mais fácil e você cada vez mais entediada. Tem alvos que não possuem quase resistência nenhuma a seus ataques e apenas caem mortos em segundos. Porém, um dia, um alvo pareceu muito interessante para você, um Diferente. Você não sabia muito sobre eles, porém, havia muito curiosidade de como eles se pareceriam durante a morte. Você planejou cada passo detalhadamente para concluir o assassinato com perfeição. Contudo, no momento do assassinato, algo inesperado aconteceu. Um outro mercenário já havia ido atrás dele antes de você. Ele já havia matado toda a tripulação e estava a caminho de terminar o serviço matando o Diferente. Chateada, mas ainda respeitando as regras de mercenário, você recuou e acabou voltando para sua base atrás de mais alvos interessantes. Depois disso, você recebeu um outro chamado para matar um outro Diferente em um tipo de cidade "Americana".`,
    frag: `“Eu me lembro da primeira vez jogando skyrim no xbox do meu primo, eu tava fugindo dos guardas pq eu matei um porco de algum npc”\n\n“Lembro quando eu estava num acampamento perto da praia, eu encontrei uma criança e eu decidi apostar corrida contra ela, eu não era mais rápido então pra tentar ganhar eu cortei caminho passando por dentro de um salão de festas com chão de concreto, por causa da chuva de mais cedo eu escorreguei e cai, de repente minha memória corta e eu só lembro de olhar pro meu pé sangrando enquanto eu tava no chuveiro”\n\n“lembro de uma vez que meu primo tinha instalado uns bgl estranho em um computador do meu irmão/meu, eu fui mexer e abriu uma propaganda +18 e quem levou a culpa fui EU (detalhe eu tinha uns 8 anos)”\n\n"Lembro de várias vezes que eu assistia vídeos no youtube quando eu era criança, vídeos de minecraft, pokemon e outros jogos."`
  }
};

const AYO = {
  id: 'u3', n: 'Ayo', sub: 'Anodita Carmesim', x: 8, y: 5, hp: 198, max: 198, c: '#7a287b', o: '', on: false, z: 1, lr: 5, cb: true, pc: true, grp: 'Heróis do Acaso', theme: 'herois', img: '/img/u_ayo.png',
  s: {
    idade: '22 anos', altura: '1,90 cm', gen: 'Gênero-Fluido', esp: 'Anodita/Vampira', cl: 'Mago Druida/Mundano Fodástico', tal: 'Amigo dos Animais', deu: 'Os Guardiões',
    amb: '(escolha a sua própria ambição Ber)', link: 'Sua vida inteira',
    lv: 12, san: [48, 48], pe: [30, 30], pm: [115, 115],
    def: '17 (26)', esq: '22 (31)', rd: '8 fisíca, 5 mágica, (12 de todo dano)', ini: '', mov: '20 ft', cred: 6000, pa: 3,
    at: [2, 2, 0, 1, 2, 3],
    sk: skills({ 'Atacar(armas especiais)': '15', 'Arremessar': '3', 'Acrobacia': '10', 'Arcanismo': '20', 'Atletismo': '10',
      'Atuação': '10', 'Enganação': '10', 'Lidar com animais': '5', 'Percepção': '5 + 8', 'Persuasão': '10' }),
    cap: '2,5/7',
    eq: [
      { n: 'Socos', k: 'arma', dm: '3d6+FOR', cr: '20xMAX', tp: 'Impacto', md: '', t: '' },
      { n: 'Runa de libertação', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' },
      { n: 'Chaveiro Canalizador (Pesa 0,2)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Tem a DT das suas habilidades ou magia aumentada em 2.' },
      { n: 'Chaveiro Absorsor (Pesa 0,2)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Recebe 5 PM ao eliminar algum inimigo.' },
      { n: 'Laço da Vida (Pesa 0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Quando entrar em morrendo, pode usar e sair de morrendo com 1 de vida.' },
      { n: 'Luva de Prata (Pesa 0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Suas magias arcanas pessoais que concedem bônus na Defesa ou em testes de resistência têm esse bônus aumentado em +2.' },
      { n: 'Manto de Ectonurita (Pesa 0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Suas propriedades místicas aumentam o dano de magias em um dado do mesmo tipo.' },
      { n: 'Tatuagem Iluminada (Arcanismo) (Pesa 0)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Tatua uma figura ou frase relacionada a alguma perícia e ganha +5 nela sem contar no limite.' },
      { n: 'Tatuagem Iluminada (Atacar Armas Especiais) (Pesa 0)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Tatua uma figura ou frase relacionada a alguma perícia e ganha +5 nela sem contar no limite.' },
      { n: '2 Símbolo da Vida (Pesa 0,3)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Ao destruir, cura 4d8+4 de vida.' },
      { n: 'Celular Flip (Pesa 0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'É um celular flip.' }
    ],
    ab: [
      ab(0, 'Companheiro Animal (+5 Arcanismo / Modificado por Nascença)', 'Você consegue entender as intenções e sentimentos de animais, e pode usar Lidar de Animais para mudar a atitude deles. Além disso, possui um melhor amigo animal que fornece +5 em Arcanismo e no nível 7 fornece o bônus do talento Modificado por Nascença. Se morrer, você perde 20 de Sanidade permanentemente e fica perturbado até o fim da cena.'),
      ab(0, 'Modificado por Nascença', 'Você obtém um MOD à sua escolha ignorando os requisitos. Porém, começa com metade da Sanidade.'),
      ab(0, 'Ser de Mana', 'Você consegue ver e diferenciar traços de mana, recebendo +3 em testes para identificar magias ou para encontrar alguém que a tenha usado, além de receber +1 PM por nível e a cada 5 níveis aprende uma magia. Imune a doenças e venenos.'),
      ab(0, 'Forma Anodita', 'Pode gastar 10 PM para assumir uma forma de pura energia: deslocamento de voo igual ao normal, RD física igual à MAG, ilumina como lâmpada e escolhe benefícios (PM temporários = nível+MAG; RD física/mágica = 2×MAG; reduz gasto de PM em 1/5 do nível; troca custo de habilidades por PM; +MAG na CD de magias; soma MAG+3 em testes; metade do dano mágico vira PM/PV temporário). A cada 5 níveis pode adicionar +1 benefício.'),
      ab(0, 'Forma Gloriosa', 'Recebe +6 em testes de CAR (dobra se conquistar um alvo pelo carisma) e ganha Instinto Sanguinário, Presença Nefasta e Faro Aguçado (para cheiro de sangue).'),
      ab(0, 'Escuridão Nefasta', 'Recebe o dobro de dano solar e possui fraquezas vampíricas.'),
      ab(0, 'Mana Oculta', 'Toda recompensa que você receber vale o triplo, mas todos os caçadores de recompensa irão caçar você mais frequentemente.'),
      ab(1, 'Conhecimento Arcano', 'Você começa com 2 magias iniciais e a cada nível upado, você poderá escolher uma das magias.'),
      ab(1, 'Pessoa Normal', 'Toda jogada de carisma, você pode gastar 3 PE para ter vantagem nessa rolada.'),
      ab(1, 'Companheiro Espiritual (Lobo Estelar)', '1° Nível: Pode agir no seu turno e realizar ações simples.\n5° Nível: Ganha +2 em ataque e defesa e pode realizar investidas ou voos curtos.\n10° Nível: Pode usar habilidades de uma classe e trilha até o nível 3.'),
      ab(1, 'Ritual da Harmonia (Efeito Passivo)', 'Sempre que estiver em um ambiente natural (floresta, montanha, pântano, etc.), regenera 3 de PM e 2 de PV por turno.'),
      ab(1, 'Desenvolvimento Radical', 'No primeiro nível e a cada 5 níveis pode receber um poder de outra trilha limitado ao nível 3 no máximo.'),
      ab(1, 'Bazucas para que? Se temos os Socos (Efeito Passivo)', 'Seu dano do soco aumenta 1 passo de dano, e isso se segue a cada 5 níveis.'),
      ab(1, 'Aura da Vida Selvagem (Níveis 1 a 3)', '1° Nível (5 PM): Aura de 10 ft onde aliados recebem +2 de DEF e 2 de cura por turno.\n2° Nível (8 PM): Aura de 15 ft onde inimigos sofrem -2 de acerto e aliados +2 DEF e 2 de cura.\n3° Nível (11 PM): Aura de 20 ft, inimigos -2 acerto, remove 1 condição negativa de um aliado e aliados +2 DEF e 2 de cura.'),
      ab(1, 'Transmutação Selvagem (Níveis 1 a 5)', 'Altera sua forma para assumir características animais (Rato, Falcão, Escorpião, Polvo, Lobo, Pantera, Tubarão, Urso, Pterossauro) ganhando Características de Anatomia, PV e PE da forma. No nível 4/5 pode assumir a forma da raça de um ser senciente visto.'),
      ab(1, 'Corpo Foda (Níveis 1 a 3)', 'Ganha +3 de vida e PE por nível e seus punhos causam +2 passos a mais do dano normal da sua força.'),
      ab(1, 'Vigor do Touro (Níveis 1 a 3)', 'A cada nível você ganha +9 de vida a mais por subir de nível.'),
      ab(2, 'Tenha Vontade', 'Gastando 8 PE, você pode retirar um efeito negativo que está te afetando (exceto Morrendo, Banho de Sangue, Submergido por Lava, Agarrado, Confuso, Doente).'),
      ab(2, 'Potência Verde', 'Você recebe uma RD 5 contra magias, além de que suas magias causam 1d10 de dano a mais.'),
      ab(3, 'Aura Lacerante', 'Uma criatura agressiva que terminar seu turno dentro de 15 fts de você deve realizar um teste de Atletismo com MAG (DT 25+Arcanismo). Em falha recebe Xd6 + MAG de dano mágico (X = metade do nível); em sucesso recebe metade.'),
      ab(5, 'Instinto Sanguinário / Faro Aguçado / Olhos Sombrios', 'Instinto Sanguinário: +1/4 do nível na iniciativa.\nFaro Aguçado: vantagem em Percepção pelo olfato.\nOlhos Sombrios: ignora escuridão e recebe +5 em Percepção (+1 a cada 4 níveis).')
    ],
    mods: [
      { n: 'Magia é pros Fortes', t: 'Aumenta a DT de suas magias em +5, e recebe resistência a dano físico igual ao dobro da sua MAG.' },
      { n: 'Atributo Extra', t: 'Ganha +1 ponto de atributo instantaneamente para adicionar em qualquer atributo de sua escolha.' },
      { n: 'Magia Extra', t: 'Recebe +2 PM por nível.' },
      { n: 'Magia Complexa', t: 'Aumenta a DT de suas magias em +10, mas diminui a DT de suas outras habilidades não mágicas em -5.' }
    ], modcap: '4/6',
    mgdt: '58', mgnote: 'Círculo 1: 1 PM | Círculo 2: 5 PM | Círculo 3: 10 PM',
    mg: [
      { n: 'Aparatar', tp: 'Arcana 1 (Transmutação)', ex: 'Movimento', al: '30 ft', ta: 'Você', du: 'Instantânea', t: 'Você se teletransporta para qualquer direção que estiver olhando; 1/4 do nível vezes por cena pode usar como reação.' },
      { n: 'Compreensão', tp: 'Universal 1 (Adivinhação)', ex: 'Padrão', al: 'Toque', ta: '1 criatura ou texto', du: 'Cena', t: 'Entende idiomas escritos/falados, sentimentos de animais ou ouve pensamentos (Arcanismo anula).' },
      { n: 'Detectar Ameaças', tp: 'Divina 1 (Adivinhação)', ex: 'Padrão', al: 'Pessoal', ta: 'Esfera de 50 ft', du: 'Instantânea', t: 'Percebe a presença e localização de criaturas hostis na área, mesmo através de barreiras.' },
      { n: 'Mísseis Mágicos', tp: 'Arcana 1 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Até 3 criaturas', du: 'Instantânea', t: 'Lança 3 setas de energia que causam 2d6+1d10+1 pontos de dano de magia cada.' },
      { n: 'Névoa', tp: 'Universal 1 (Convocação)', ex: 'Padrão', al: 'Curto', ta: 'Nuvem 20 ft raio', du: 'Cena', t: 'Névoa espessa obscurece a visão (camuflagem a 10 ft, camuflagem total a 15 ft).' },
      { n: 'Controlar Plantas', tp: 'Divina 1 (Transmutação)', ex: 'Padrão', al: 'Curto', ta: 'Quadrado 30 ft', du: 'Cena', t: 'Plantas enredam criaturas na área (Acrobacia anula) e criam terreno difícil.' },
      { n: 'Orientação', tp: 'Divina 1 (Adivinhação)', ex: 'Movimento', al: 'Curto', ta: '1 criatura', du: 'Cena', t: 'Alvo rola um dado adicional em perícias baseadas no atributo escolhido.' },
      { n: 'Mergulho Desolador', tp: 'Arcana 2 (Evocação)', ex: 'Padrão', al: 'Pessoal', ta: 'Círculo de 10 ft', du: 'Instantânea', t: 'Explosão de mana que causa 6d12+1d10 em todas as criaturas na área (Acrobacia reduz à metade).' },
      { n: 'Espírito Vingativo', tp: 'Arcana 2 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Linha', du: 'Instantânea', t: 'Projétil de alma que causa 5d10+1d10+5 de dano mágico (Acrobacia reduz).' },
      { n: 'Purificação', tp: 'Divina 2 (Evocação)', ex: 'Padrão', al: 'Toque', ta: '1 criatura', du: 'Instantânea', t: 'Remove uma condição negativa (Abalado, Apavorado, Cego, Envenenado, Paralisado, etc.).' },
      { n: 'Velocidade Arcana', tp: 'Arcana 2 (Transmutação)', ex: 'Padrão', al: 'Curto', ta: '1 criatura', du: 'Cena', t: 'Alvo realiza uma ação padrão ou de movimento adicional por turno (não pode lançar magias).' },
      { n: 'Chuva Ácida', tp: 'Paranormal 3 (Paranormal)', ex: 'Padrão', al: 'Curta', ta: '60 ft raio', du: 'Instantânea', t: 'Chuva de lodo causa 8d12+1d10+18 de dano de morte e deixa alvos fracos e vulneráveis pela cena.' },
      { n: 'Corpo Fantasma', tp: 'Paranormal 3 (Necromancia)', ex: 'Padrão', al: 'Pessoal', du: 'Sustentada', ta: 'Você', t: 'Concede +7+2 de defesa e 10+2 de resistência a todos os danos físicos.' },
      { n: 'Tentáculos de Trevas', tp: 'Arcana 3 (Necromancia)', ex: 'Padrão', al: 'Médio', ta: 'Círculo 18 ft raio', du: 'Cena', t: 'Tentáculos agarram (Arcanismo) e esmagam causando 6d12+4+1d10 de dano de trevas por turno.' },
      { n: 'Servo Morto-Vivo', tp: 'Universal 3 (Necromancia)', ex: 'Completa', al: 'Toque', ta: '1 cadáver', du: 'Instantânea', t: 'Transforma cadáver em esqueleto ou zumbi aliado com metade dos PV reais.' }
    ],
    bio: '', frag: ''
  }
};

const CICATRIZ = {
  id: 'u4', n: 'Cicatriz', sub: 'Cicatrizado pelos cosmos', x: 10, y: 5, hp: 118, max: 118, c: '#6e655f', o: '', on: false, z: 1, lr: 5, cb: true, pc: true, grp: 'Heróis do Acaso', theme: 'herois', img: '/img/u_cicatriz.png',
  s: {
    idade: '22 anos', altura: '1,98 cm', gen: 'Masculino', esp: 'Osmosiano', cl: 'Especialista? Suporte?', tal: 'Bugado', deu: '???',
    amb: '???', link: 'Cicatriz Lore',
    lv: 10, san: [44, 44], pe: [110, 110], pm: [0, 0],
    def: '23', esq: '17', rd: '10, imunidade à impacto.', ini: '', mov: '17 ft', cred: 0, pa: 4,
    at: [3, 2, 4, 2, 0, -1],
    sk: skills({ 'Atacar(socos)': '20', 'Atacar(armas especiais)': '10', 'Acrobacia': '5', 'Atletismo': '10',
      'Furtividade': '5', 'Intuição': '10', 'Medicina': '7', 'Percepção': '5', 'Profissão': '5', 'Sobrevivência': '10' }),
    cap: '7,5/8',
    eq: [
      { n: 'Soco', k: 'arma', dm: '3d12+3', cr: '20x/max', tp: 'Impacto', md: '', t: '' },
      { n: 'Fragmento de Reri (Peso 1)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Obs: Absorva Reri em casos essenciais, um material volátil demais para seu corpo.' },
      { n: 'Fragmento de Pedra (Peso 1)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' },
      { n: 'Fragmento de Ferro (Peso 1)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' },
      { n: 'Fragmento de Vibranium (Peso 1)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' },
      { n: 'Dedo de Tetramando (Peso 1)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' },
      { n: 'Cabelo de Kryptoniano (Peso 1)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' },
      { n: 'Fragmento da Jasper (Peso 0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' },
      { n: 'Botão de Chamado do Capitão América (Peso 1)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' }
    ],
    ab: [
      ab(0, 'Modificado de Nascença', 'Você obtém um MOD à sua escolha ignorando os requisitos. Porém, começa com metade da Sanidade.'),
      ab(0, 'Absorção Por Osmose (Material / Energética / Vital / Genética)', 'Material: Absorve um material recebendo RD, Defesa e Dano Extra desarmado (+3 a cada 5 níveis) e transforma os punhos em arma corpo a corpo (ação de movimento).\nEnergética: RD 10 a Energia/Elemental; reação + 8 PE reduz dano pela metade e converte em PE/PM temporários para disparar rajadas (1d6+1 por ponto).\nVital: Drena 2d8+MAG PV/PE/PM (ignora RD) e ganha metade em pontos temporários.\nGenética: Absorve DNA adquirindo bônus/habilidade racial na cena ou permanente (até 1/5 do nível).'),
      ab(0, 'O Que Os Pobres Têm', 'Recebe 50% a menos dos créditos multiversais por nível até o nível 10, e caçadores de recompensa o perseguem mais frequentemente.'),
      ab(1, 'Eclético', 'Quando faz um teste de uma perícia, você pode gastar 4 PE para receber +5 nesta perícia.'),
      ab(1, 'Olhos Sempre Abertos', 'Recebe uma reação extra por turno (+1 a cada 5 níveis) para técnicas de combate e poderes de especialista.'),
      ab(1, 'Desenvolvimento Radical', 'Recebe poderes de outra trilha limitado ao nível 3 (Frenesi de Combate, Resistência à Dor e Papai Ama, Papai Cuida).'),
      ab(1, 'Frenesi de Combate (Níveis 1 e 2)', 'Gastando 5 PE, entra em frenesi por 1d4 rodadas: +5 no acerto e +10 no dano, só podendo realizar ataques.'),
      ab(1, 'Revigorar Amigos (Níveis 1 a 4)', '1° Nível: 5 PE + completa cura 1d6 PV ou sanidade.\n2° Nível: 5 PE + padrão cura 2d6.\n3° Nível: 10 PE + padrão cura 4d6+INT/CAR em múltiplos aliados.\n4° Nível: 15 PE + padrão cura 6d8+INT/CAR de dois status (PV/sanidade) e +15 PE remove condição física.'),
      ab(1, 'Corpo Foda (Níveis 1 a 4)', 'Ganha +4 de vida e PE por nível, punhos causam +4 passos a mais de dano, RD física 5 e +6 ft de movimento.'),
      ab(1, 'Lutador de Artes Marciais', 'Passivo: +1d de dano e +2d no ataque desarmado.\nPoderoso Soco do Dragão (16 PE): Triplo do dano desarmado e empurra 25 ft.\nDança do Dragão (24 PE): Ataque giratório em todos adjacentes.\nDragão Inverso (32 PE): Investida longa, troca de lugar com o alvo, -15 DEF e -20 ft.\nMarra do Dragão (40 PE): Obriga inimigos a atacarem você, ficando imune e refletindo o dano.'),
      ab(2, 'Sugalita', 'Você pode gastar 8 PM para passar um quarto do dano mágico tomado de volta para o seu oponente.'),
      ab(2, 'Absorção Perfeita', 'Gastando 10 PE pode ganhar um quarto do dano recebido em PM temporária.'),
      ab(3, 'Não Me Ajoelho', 'Uma vez por cena, ao chegar a 0 PV, mantém-se de pé e cura 1d10+VIG PV.'),
      ab(3, 'Boxe (Manda Um Jab!)', 'Gastando 10 PE, pode realizar mais um ataque desarmado.'),
      ab(5, 'Carapaça Mutante (Imunidade a Impacto)', 'Recebe RD física igual a 1/4 do nível e imunidade a dano de Impacto.')
    ],
    mods: [
      { n: 'Atributo Extra', t: 'Ganha +1 ponto de atributo instantaneamente para adicionar em qualquer atributo de sua escolha.' },
      { n: 'Domínio Em Arma (Socos)', t: 'Escolhe uma perícia de ataque, ao fazer testes dessa perícia recebe um bônus de +5.' },
      { n: 'Maestria Em Arma', t: 'Armas que se apliquem em seu Domínio Em Arma recebem +1d de dano e o bônus no teste se torna +10.' }
    ], modcap: '3/5',
    mg: [], mgdt: '', mgnote: '', bio: '', frag: ''
  }
};

const ESME = {
  id: 'u5', n: 'Esme', sub: 'Usuário de Stand', x: 12, y: 5, hp: 73, max: 73, c: '#6a4c93', o: '', on: false, z: 1, lr: 5, cb: true, pc: true, grp: 'Heróis do Acaso', theme: 'herois', img: '/img/u_esme.png',
  s: {
    idade: '167 anos', altura: '1,97', gen: 'Feminino', esp: 'Gem', cl: 'Mundano Usuário de Stand', tal: 'Experimento', deu: 'Killbane',
    amb: 'Ser livre, sair da vida de mercenária', link: '',
    lv: 7, san: [41, 41], pe: [23, 23], pm: [43, 43],
    def: '21', esq: '22', rd: '4 geral', ini: '', mov: '20 FTs', cred: 0, pa: 0,
    at: [0, 2, 1, -1, 2, 4],
    sk: skills({ 'Atacar(socos)': '10+5', 'Atacar(armas especiais)': '5', 'Atirar(tecnologias)': '5', 'Arremessar': '5+2',
      'Acrobacia': '10+2', 'Arcanismo': '10', 'Atletismo': '10+2', 'Atuação': '0+2', 'Enganação': '5+2', 'Furtividade': '0+2',
      'Intimidação': '5+2', 'Lidar com animais': '5+2', 'Persuasão': '5+2', 'Prestidigitação': '5+2' }),
    cap: '0/5',
    eq: [
      { n: 'Manoplas Brincalhonas', k: 'arma', dm: '10d12+12+DES', cr: '20xMAX', tp: 'Impacto', md: 'Beskar', t: 'Beskar: +2 em testes de ataque e +2d de dano; +2 em testes não-ataque baseados em CAR, DES ou FOR.' },
      { n: 'Tatuagem Iluminada (Atacar Socos) (Pesa 0)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Ganha +5 em Atacar(socos) sem contar no limite.' },
      { n: 'Tatuagem Iluminada (Acrobacia) (Pesa 0)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Ganha +5 em Acrobacia sem contar no limite.' }
    ],
    ab: [
      ab(0, 'Mutação (Natural Potence)', 'Você recebe resistência a dano 4 e Característica de Anatomia ou Modificação Corporal à escolha. Sofre −1D em Persuasão.'),
      ab(0, 'Arma Gem', 'Invoca arma natural de acordo com sua pedra; a cada 3 níveis o dano aumenta em um passo.'),
      ab(0, '“Feita de Amor”', 'Capacidade de se fundir com outra Gem para se fortalecerem (duplica atributos e perícias com Gem do mesmo tipo).'),
      ab(0, 'Seres Iluminados', 'Feita de pura luz sustentada pela pedra: imune a condições físicas, condições mentais têm dobro de efeito; ao tomar metade da vida em um ataque "pufa" por 1d4+1 rodadas; a 0 PV vira pedra.'),
      ab(1, 'Pessoa Normal', 'Toda jogada de carisma, você pode gastar 3 PE para ter vantagem nessa rolada.'),
      ab(1, 'Habilidade do Stand (Efeito Passivo)', 'Escolhe um poder de uma classe à sua escolha para o seu stand possuir, evoluindo com seu nível.'),
      ab(1, 'Bacalhaça', 'Toda adversidade que você presenciar (ataque, armadilha, etc.) com o stand perto se torna algo mais engraçado e trapalhão (armadilha vira casca de banana, chão fica molhado, etc.).'),
      ab(1, 'Vitalidade do Stand (Efeito Passivo)', 'O atributo MAG soma no ganho de vida (3+VIG+MAG por nível).'),
      ab(1, 'Força do Stand (Níveis 1 a 4)', '1° Nível: MAGd6+3 | 2° Nível: MAGd8+6 | 3° Nível: MAGd10+9 | 4° Nível: MAGd12+12 de dano no ataque.'),
      ab(1, 'Alcance do Stand (Níveis 1 e 2)', '1° Nível: 30 FT | 2° Nível: 50 FT.'),
      ab(1, 'Velocidade do Stand (Níveis 1 a 4)', '1° Nível: 2 ataques (-1) | 2° Nível: 3 ataques (-1) | 3° Nível: 4 ataques (-2) | 4° Nível: 5 ataques (-2).'),
      ab(1, 'Corpo Foda (Níveis 1 e 2)', 'Ganha +2 de vida e PE por nível e seus punhos causam +1 passo a mais de dano.'),
      ab(2, 'Lucha Lucha', 'Você adquire a habilidade Corpo Foda no nível 2, evoluindo a cada 5 níveis.'),
      ab(3, 'Artista Marcial · BOXE', 'Direto: Aumenta o dano de ataques desarmados em um passo e soma DES no dano desarmado.\nPosição de defesa: Gastando movimento, reduz ft pela metade e ganha +10 de defesa.\nMANDA UM JAB!: Gastando 10 PE, realiza mais um ataque desarmado.'),
      ab(4, 'Natural Potence', 'Implante posto em uma arma natural para fortalecê-la: sobe o dado de dano em um passo e escolhe qualquer tipo de dano (menos verdadeiro).')
    ],
    mods: [
      { n: 'Domínio em arma (Soco)', t: 'Escolhe uma perícia de ataque, ao fazer testes dessa perícia recebe um bônus de +5.' }
    ], modcap: '1/3',
    mg: [], mgdt: '', mgnote: '',
    bio: `Me lembro de poucas coisas antes dos experimentos, apenas flashes e memórias mais afetivas para mim. Como minhas missões com minhas colegas ametistas e quando conheci a Hessonita da Colônia 413. Depois só poucos traços de momentos vividos onde a gente não era EsmeRalda. Ficar separadas tornava nossas formas instáveis e dolorosas de se manter por muito tempo. Normalmente fazemos isso para podermos discutirmos o que iríamos fazer a seguir, mesmo que EsmeRalda tivesse outras intenções. Ralda me falou que gostava do que a gente fazia, deixava ela se sentir poderosa e grande denovo, já que Esmeralda era uma das mercenárias mais temidas. Eu já acredito que devíamos dar um jeito de sair dessa vida e consertar o que nos foi quebrado.`,
    frag: ''
  }
};

const NULLY = {
  id: 'u6', n: 'Nully', sub: 'Desertor Vazio', x: 14, y: 5, hp: 105, max: 105, c: '#2f3542', o: '', on: false, z: 1, lr: 5, cb: true, pc: true, grp: 'Heróis do Acaso', theme: 'herois', img: '/img/u_nully.png',
  s: {
    idade: '??? anos', altura: '93 cm', gen: 'Não Binário', esp: 'Vazio', cl: 'Combatente Paladino', tal: 'Profetizado', deu: '??? (Neutro)',
    amb: 'Nully ser elu mesma', link: '',
    voidOn: false,
    voidAlt: {
      lv: 10, hp: 195, max: 195, san: [10, 10], pe: [167, 167], pm: [146, 146],
      def: '25', esq: '22+5 (27)',
      rd: 'Imune a ataques físicos de armas normais ou punhos livres (exceto armas especiais ou imbuídas em magia)',
      ini: '', mov: 'Onde conseguir olhar (3 ataques na ação padrão)',
      at: [0, 2, 2, 1, -1, 8],
      mgdt: '37',
      mgnote: 'Ruptura da Casca: "Ao abandonar todo o seu passado e se desprender das amarras do seu lar original, nada mais importa e tudo se torna vazio..."',
      ab: [
        ab(0, 'Ruptura da Casca (Vazio Absoluto)', 'Ao abandonar todo o seu passado e se desprender das amarras do seu lar original, nada mais importa e tudo se torna vazio... Imune a ataques físicos de armas normais ou punhos livres, deslocamento para onde conseguir olhar e 3 ataques por ação padrão.'),
        ab(1, 'Aura do Vazio (Níveis 1 a 3)', 'Uma aura vazia emana de você, fortalecendo você e enfraquecendo inimigos.\nNível 1: Para cada ser em um raio de 5 ft, você recebe +2 de ataque e RD geral.\nNível 2: Para cada ser em um raio de 10 ft, você recebe +3 de ataque e RD geral. Inimigos perdem -1 de acerto no alcance.\nNível 3: Para cada ser em um raio de 15 ft, você recebe +3 de ataque e RD geral, regenera 5 de vida a cada rodada por cada ser no alcance da aura e inimigos perdem -2 de acerto.'),
        ab(1, 'Aura do Bastião (Vazio)', 'Todo inimigo dentro de 10 ft de você recebe -3 na DEF (-6 no nível 10, +9 no nível 15, +12 no nível 20).'),
        ab(1, 'Golpe Sagrado / Profano do Vazio (Níveis 1 a 3)', 'Nível 1 (3 PE + mov): +4D6 de dano, ataca com MAG e causa -1 na defesa do alvo por 1 turno.\nNível 2 (5 PE + mov): +5D6 de dano, ataca com MAG e causa -2 na defesa por 1 turno.\nNível 3 (7 PE + mov): +6D6 de dano, ataca com MAG, causa -3 na defesa e alvo não pode ser curado por 2 turnos.')
      ],
      mg: [
        { n: 'Absorver Vazio (Foco)', tp: 'Divina 1 (Transmutação)', ex: 'Padrão', al: 'Pessoal', ta: 'Você', du: 'Instantânea', t: 'Recupera Xd6+2 de vida, onde X é o seu nível, e se estiver com alguma condição, retira ela.' },
        { n: 'Avanço Sombrio (Aparatar)', tp: 'Arcana 1 (Transmutação)', ex: 'Movimento', al: '30 ft', ta: 'Você', du: 'Instantânea', t: 'Você se teletransporta para qualquer direção que estiver olhando; metade do seu nível vezes por cena pode usar como reação.' },
        { n: 'Consumir Destino (Concentração de Combate)', tp: 'Arcana 1 (Adivinhação)', ex: 'Movimento', al: 'Pessoal', ta: 'Você', du: '1 rodada (ou Cena +2 PM)', t: 'Você rola três vezes o teste de ataque e usa o melhor resultado.' },
        { n: 'Domínio do Vazio (Detectar Ameaças)', tp: 'Divina 1 (Adivinhação)', ex: 'Padrão', al: 'Pessoal', ta: 'Esfera de 50 ft de raio', du: 'Instantânea', t: 'Você percebe a presença e a localização de criaturas inamistosas ou hostis na área, mesmo através de barreiras físicas.' },
        { n: 'Raio Vazio (Raio Solar)', tp: 'Divina 2 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Linha', du: 'Instantânea', t: 'Rajada de energia vazia que escurece o campo de batalha: 6d8+5 de dano (ou 5d12 em mortos-vivos) e deixa Ofuscado por 1 rodada (Acrobacia reduz à metade).' },
        { n: 'Velocidade Obscura (Velocidade)', tp: 'Arcana 2 (Transmutação)', ex: 'Padrão', al: 'Curto', ta: '1 criatura', du: 'Cena', t: 'O alvo pode realizar uma ação padrão ou de movimento adicional por turno.' },
        { n: 'Espírito Vingativo / Alma Sombria', tp: 'Arcana 2 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Linha', du: 'Instantânea', t: 'Causa 4d10+5 de dano mágico. Alma Sombria: passa a causar 8d10+10 de dano mágico e não possui mais resistência.' }
      ]
    },
    lv: 11, san: [10, 10], pe: [74, 74], pm: [51, 51],
    def: '25', esq: '22+5 (27)', rd: '6 geral / 17 físico (Ruptura: imune a armas normais/punhos livres)', ini: '', mov: '17 fts', cred: 150, pa: 2,
    at: [0, 2, 2, 1, -1, 4],
    sk: skills({ 'Atacar(armas especiais)': '10+5', 'Arremessar': '5', 'Acrobacia': '5', 'Arcanismo': '15+5', 'Atletismo': '10',
      'Furtividade': '5', 'História': '5', 'Intuição': '5', 'Investigação': '5', 'Percepção': '10', 'Prestidigitação': '2', 'Sobrevivência': '5', 'Tática': '5' }),
    cap: '7/7',
    eq: [
      { n: 'Ferrão Amaldiçoado', k: 'arma', dm: '4d8+FOR+MAG(4)', cr: '17x3', tp: 'Cortante', md: 'Maciça, Drenadora, Escamas de Godzilla', t: 'Drenadora: Crítico deixa criatura Fraca pela cena e cura metade do dano em PV temporário.\nEscamas de Godzilla: +2d de dano e ganha metade do custo de magias recebidas em PM.' },
      { n: 'Ferrão Magia', k: 'arma', dm: '4d8+3d6+2xMAG', cr: '17x3', tp: 'Dano vazio', md: '', t: '' },
      { n: 'Mochila Pequena', k: 'item', dm: '', cr: '', tp: '', md: '', t: '+2 espaços de inventário.' },
      { n: 'Placas (Delicada) (1,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' },
      { n: 'Tatuagem Iluminada (Atacar especiais)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' },
      { n: 'Manto da Hornet (0.5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Vantagem em testes de acrobacia, +5 em esquiva, enquanto estiver vestindo poderá usar um estilo de combate (trocável a cada descanso).' },
      { n: 'Chaveirinho de louva a deus / Cachecol vermelho de seda / Cristal Verde de Burnet / Pedaços de seda', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Bilhete do Stan Lee <3 ("tava desconfortável dormir ai")\nBilhete Esme: “se em alguma exploração vc encontrar o nome \'yoshikage joao\' me avise por favor.”' }
    ],
    ab: [
      ab(0, 'Carapaça Vazia', 'Corpo inteiramente vazio: não possui barra de sanidade normal, imune a condições mentais e recebe o Ferrão dos Insetos, Devorador de Energia e Corpo Minúsculo.'),
      ab(0, 'Vazio Controlado', 'Recebe Foco ou Vincular; todas as magias causam dano mágico de Vazio e Espírito Vingativo, Mergulho Desolador e Espectros Uivantes evoluem para Alma Sombria, Escuridão Descente e Grito do Abismo.'),
      ab(0, 'Receptáculo Quebrado', 'Ao zerar a vida, renasce no último descanso como alma (1 PV, 0 PE) e precisa recuperar seus itens em até 5 horas ou o vazio toma sua cabeça. Limite máximo de 5 MODs.'),
      ab(0, 'Devorador de Energia', 'Ao passar em teste de resistência contra habilidade mágica, recebe 5 PM temporários (até 1/4 do nível por cena).'),
      ab(0, 'Corpo Minúsculo (Passiva)', 'Você recebe vantagem nos testes de resistência e perícia de DES.'),
      ab(1, 'Ataque Especial', 'Gasta 5 PE para +5 no ataque ou dano (+3 PE para cada +5 adicional a cada 5 níveis).'),
      ab(1, 'Luta ou Fuga / Abraçando a Escuridão', 'Recebe +5 em Arcanismo e +10 PE temporários ao ver sinal de sua premonição. Na sombra, ganha +5 de furtividade pela cena.'),
      ab(1, 'Bênção do Guerreiro Sagrado / Crença Total / Múltipla Devoção', 'Soma MAG no ganho de PV e PE por nível e metade da MAG em VIG; pode pegar 3 bênçãos de sua divindade e adorar uma segunda divindade.'),
      ab(1, 'Conhecimento Divino / Golpe Sagrado (Níveis 1 a 3)', 'Golpe Sagrado: Gasta 3/5/7 PE + movimento para causar +2d6/+3d6/+4d6 (ou +4d6/+5d6/+6d6 na Ruptura) de dano adicional, atacar com MAG e reduzir defesa do alvo.'),
      ab(1, 'Aura da Justiça / Aura do Bastião / Aura Reforçada', 'Auras em 5 a 20 ft que concedem bônus de ataque, PV temporários, RD necrótica e +6 DEF para aliados (ou -6 DEF nos inimigos na Ruptura), além de RD física igual ao nível.'),
      ab(2, 'ORDEM! / "VOCÊ NÃO PODE ALTERAR O DESTINO" / O PAI TA ON! / TELEPATIA MÍSTICA', 'ORDEM! (10 PM): Arcanismo + MAG (DT 15+Arcanismo) ou alvo perde próximo turno.\nVOCÊ NÃO PODE ALTERAR O DESTINO (15 PM): Avança uma rodada inteira.\nO PAI TA ON!: Concede Raio Solar.\nTELEPATIA MÍSTICA (6 PM): Marca até 3+INT alvos com runa telepática.')
    ],
    mods: [
      { n: 'Magia Extra', t: 'Recebe +2 PM por nível.' },
      { n: 'Magia é pros Fortes', t: 'Aumenta a DT de suas magias em +5, e recebe resistência a dano físico igual ao dobro da sua MAG.' }
    ], modcap: '2/5',
    mgdt: '33 (Ruptura: 37)', mgnote: 'Versão Ruptura da Casca: Nv 10, PV 195, PE 167, PM 146, MAG 8, 3 ataques por ação padrão.',
    mg: [
      { n: 'Foco / Absorver Vazio', tp: 'Divina 1 (Transmutação)', ex: 'Padrão', al: 'Pessoal', ta: 'Você', du: 'Instantânea', t: 'Recupera 3d6+2 PV (ou Xd6+2 PV na Ruptura, X = nível) e retira condição negativa.' },
      { n: 'Aparatar / Avanço Sombrio', tp: 'Arcana 1 (Transmutação)', ex: 'Movimento', al: '30 ft', ta: 'Você', du: 'Instantânea', t: 'Teleporta para onde estiver olhando; pode usar como reação.' },
      { n: 'Concentração de Combate / Consumir Destino', tp: 'Arcana 1 (Adivinhação)', ex: 'Movimento', al: 'Pessoal', ta: 'Você', du: '1 rodada', t: 'Rola dois dados no ataque e usa o melhor (três dados na Ruptura).' },
      { n: 'Detectar Ameaças / Domínio do Vazio', tp: 'Divina 1 (Adivinhação)', ex: 'Padrão', al: 'Pessoal', ta: 'Esfera 50 ft', du: 'Instantânea', t: 'Percebe presença e localização de criaturas hostis na área.' },
      { n: 'Raio Solar / Raio Vazio', tp: 'Divina 2 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Linha', du: 'Instantânea', t: 'Causa 3d8+5 (6d8+5 na Ruptura) de dano e deixa Ofuscado por 1 rodada.' },
      { n: 'Espírito Vingativo / Alma Sombria', tp: 'Arcana 2 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Linha', du: 'Instantânea', t: 'Causa 4d10+5 de dano mágico. Alma Sombria (+5 PM): 8d10+10 sem resistência.' },
      { n: 'Velocidade Arcana / Velocidade Obscura', tp: 'Arcana 2 (Transmutação)', ex: 'Padrão', al: 'Curto', ta: '1 criatura', du: 'Cena', t: 'Alvo realiza uma ação padrão ou de movimento adicional por turno.' },
      { n: 'Espectros Uivantes / Gritos do Abismo', tp: 'Arcana 2 (Evocação)', ex: 'Padrão', al: 'Pessoal', ta: 'Cone de 15 ft', du: 'Instantânea', t: 'Causa 12d6+5 divididos na área. Gritos do Abismo (+5 PM): 16d8+10 de dano.' }
    ],
    bio: `Desde de meu nascimento minha família sempre foi destinada a um destino maior e glorioso em prol do povo de Hollownest. Eu nunca acreditei nisso, meus irmãos se matavam e eram abandonados todos os dias atrás dessa meta que nosso pai propôs. Era apenas um genocidio colocado pela justificativa de evitar mais mortes. Mas isso para mim era um absurdo, e a cada dia, uma voz dentro de mim dizia para largar e seguir meu próprio rumo, sem depender da profecia ou o propósito maior que família tanto insistia em seguir.

Em uma das suas viagens atrás de respostas qual seria seu objetivo, já que a voz é enigmática demais pro seu gosto, você acabou encontrando um grupo bem exótico chamado Anti Nexus. Eles aparentemente não possuem nenhum objetivo em mente, apenas buscam prazer no caos e na destruição nos lugares que eles passam. Você acha esse conceito muito divertido, mas às vezes pode ser perigoso demais por não ser um caos muito organizado. Eles te mostraram uma fonte de recursos ilimitada que haviam obtido em uma das excursões caóticas. Um ser, feito totalmente do material que você colocasse para ele absorver. Você precisava de mais geo para fazer um aprimoramento no seu ferrão, então você colocou para absorver e depois extraiu do corpo dele. Após isso, você agradeceu pelo uso e deixou que qualquer dia que eles precisarem da sua ajuda para 1 da excursões, eles poderiam te chamar.

Em uma das suas viagens pelo universo, você acabou chegando num planeta pacato que parecia vazio. Quando estava quase desistindo, encontra uma cabana no alto de uma montanha, lá dentro, uma mulher cega com cicatrizes vermelhas nos olhos totalmente brancos. Ela conta histórias da guerra que destruiu o planeta e fala de um homem que buscava coletar informações de Marcados, dizendo que eram a chave da origem de tudo. Ela lhe mandou a localização de um amigo dela.

Uma esperança surgiu quando uma voz do além começou a conversar comigo e entender meu lado, ensinando a quebrar a profecia do Rei Pálido. Hornet tentou me impedir quando fiz o ritual, mas um portal colorido mágico se abriu e entrei rapidamente. Sem boca para falar nesse novo mundo, a voz ensinou a falar usando magia, criando runas que representavam o som de sua voz.

Chegando no destino falado — um espaço branco flutuante cheio de páginas brilhantes — encontrou um pequeno esqueleto chamado “Ink”, que protegia os mundos. Perguntou diretamente onde encontrar o homem; Ink abriu um portal de tinta para uma cidade grande e contemporânea. Ao sair, um homem o agarrou dizendo: “O seu destino pode ter sido alterado, mas sua utilidade continua a mesma. Você será útil para mim e para *($@&$#&”.`,
    frag: `- Quando eu tava com o meu pai num parque de diversões, num brinquedo, ele tava me baloiçando e eu chorei, mas com um sorriso, eu tinha uns 7-5 anos. Era um parque de diversão bem velho e a gente sempre ia lá por ser perto, tinha uma roda gigante q a gente sempre ia também, muitas árvores outonais com folhas amarelas e muitas bétulas.\n- Uma vez eu pensei eu não estar mais aqui, não tinha com quem falar sobre pq pensei que iriam pensar q era por atenção, fiquei chorando até faltar ar, fiquei com medo do escuro pq anoiteceu, e dormi tendo muitos pesadelos.\n- Tenho que colocar a memória do Cornelius sendo torturado pelo Lobo e o sentimento de imponência.\n- Acho que foi na primeira vez que ele viu o mar junto do Steiner, naquele momento eles se trataram como igual. E por causa do mar o Cornelius conseguiu talvez sentiu que poderia se sentir mais livre um dia.\n- Ruptura da Casca: "Ao abandonar todo o seu passado e se desprender das amarras do seu lar original, nada mais importa e tudo se torna vazio..."`
  }
};

const RALDA = {
  id: 'u7', n: 'Ralda', sub: 'Gem Dourada', x: 16, y: 5, hp: 10, max: 10, c: '#c78c20', o: '', on: false, z: 1, lr: 5, cb: true, pc: true, grp: 'Heróis do Acaso', theme: 'herois', img: '/img/u_ralda.png',
  s: {
    idade: '', altura: '', gen: '', esp: '', cl: '', tal: '', deu: '',
    amb: '', link: '',
    lv: 1, san: [0, 0], pe: [0, 0], pm: [0, 0],
    def: '', esq: '', rd: '', ini: '', mov: '', cred: 0, pa: 0,
    at: [0, 0, 0, 0, 0, 0],
    sk: skills({}),
    cap: '0/0',
    eq: [
      { n: 'Arma 1', k: 'arma', dm: '', cr: '', tp: 'Cortante', md: '', t: '' },
      { n: 'Item 1: Abuble', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' }
    ],
    ab: [
      ab(0, 'Habilidade 1 - Abuble', ''),
      ab(1, 'Habilidade 1 - Abuble', ''),
      ab(2, 'Habilidade 1 - Abuble', ''),
      ab(3, 'Habilidade 1 - Abuble', ''),
      ab(4, 'Habilidade 1 - Abuble', ''),
      ab(5, 'Habilidade 1 - Abuble', '')
    ],
    mods: [], modcap: '',
    mg: [], mgdt: '', mgnote: '',
    bio: '', frag: ''
  }
};



const ALVARO = {
  id: 'u8', n: 'Álvaro', sub: '"Al" Cesar', x: 18, y: 5, hp: 32, max: 37, c: '#5b3c9e', o: '', on: false, z: 1, lr: 5, cb: true, pc: true, grp: 'Heróis do Acaso', theme: 'herois', img: '/img/u_alvaro.png',
  s: {
    idade: '34 anos (vida) / 67 anos (inferno)', altura: '1,71 cm', gen: 'Masculino', esp: 'Demônio Pecador', cl: 'Mago Feiticeiro', tal: 'Herdeiro', deu: 'Sugawara no Michizane',
    amb: 'Realizar um acordo com uma entidade poderosa', link: '',
    lv: 10, san: [44, 44], pe: [0, 0], pm: [47, 85],
    def: '17+2', esq: '25', ini: '+3 (MAG)', rd: '18 físico, 15 necrótico (Imunidade: Fogo)', mov: '11 fts', cred: 250, pa: 15,
    at: [-1, 2, 1, 3, 0, 3],
    sk: skills({ 'Atirar(armas de fogo)': '5', 'Acrobacia': '12', 'Arcanismo': '20+3', 'Enganação': '5', 'Furtividade': '5', 'História': '5',
      'Intuição': '5+5', 'Investigação': '5', 'Medicina': '5', 'Percepção': '5+5', 'Persuasão': '15+5', 'Tática': '5' }),
    cap: '3,3/8',
    eq: [
      { n: 'Cajado da Família Cesar (1,5)', k: 'arma', dm: '', cr: '', tp: 'Mágico', md: 'Herança', t: 'Enquanto segurar esse cajado, você desbloqueia uma nova forma de esquiva: ao ser atacado, pode gastar sua reação para ignorar o ataque (até 1/3 do nível vezes por cena).' },
      { n: 'Chaveiro Absorsor (0,2)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Recebe 5 PM ao eliminar algum inimigo.' },
      { n: 'Dedo de Anodita (0,1)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Sempre que lançar uma magia, role 1d4. Com resultado 4, recupera metade do custo dela.' },
      { n: 'Manto de Ectonurita (0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Suas propriedades místicas aumentam o dano de magias em um dado do mesmo tipo.' },
      { n: '2 Laços da Vida (0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Quando entrar em morrendo, pode usar e sair de morrendo com 1 de vida.' },
      { n: 'Placas (1,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' }
    ],
    ab: [
      ab(0, 'Herança', 'Você recebe um item de herança até $5000. (Cajado)'),
      ab(0, 'Aptidão do Pecado (Arcanismo, Acrobacia, Voo e Controlar Água)', 'Ganha uma Característica de Anatomia, Técnica de Combate ou Magia a cada 5 níveis (no nível 1 recebe 2 deles ou +5 em duas perícias).'),
      ab(0, 'Capacidade de Voo', 'Pode gastar 8 PM para receber 25 fts de movimento de voo até o final do seu turno.'),
      ab(0, 'Aura Lacerante', 'Uma criatura agressiva que terminar seu turno dentro de 15 fts de você deve fazer teste de Atletismo com MAG (DT 25+Arcanismo). Em falha recebe Xd6+MAG de dano mágico (X = metade do nível); em sucesso metade.'),
      ab(0, 'Subir na Hierarquia', 'Sempre que realizar um pacto envolvendo almas, sobe de nível. Também recebe imunidade a dano de fogo e 15 de resistência a um dano à escolha (+1 a cada 10 níveis).'),
      ab(0, 'Refém das Castas / Imperadores (no inferno)', 'Desvantagem da raça Imps (ou Arcosianos se virar Overlord): -25 em testes normais de CAR, mas +10 para intimidar.'),
      ab(1, 'Conhecimento Arcano', 'Começa com 2 magias iniciais e aprende 1 magia a cada nível.'),
      ab(1, 'Foco Aprimorado (Efeito Passivo)', 'Seu foco soma sua inteligência no dano, na defesa e em testes de arcanismo (limitado pelo seu nível).'),
      ab(1, 'Ampliar Feitiçaria (Níveis 1 a 3)', 'Gasta 5/8/10 PM para aumentar o alcance em 4/8/12 ft, dano em +2/+5/+8 (+MAG nos níveis 2-3) e área de explosões em +2/+4 ft.'),
      ab(1, 'Explosão Elemental (Níveis 1 a 3)', 'Gasta 5/8/11 PM para alterar o dano da magia entre fogo, frio, eletricidade, ácido, luz, trevas, som e mágico (cada um aplica condição especial no nível 3) e recebe RD 2/3/5 ao elemento.'),
      ab(1, 'Cajado Aprimorado (Evocação e Transmutação)', 'Nível 1: +10 dano e +2 acerto na escola escolhida.\nNível 2: +5 dano, +2 DT e -1 PM no custo.\nNível 3: +8 dano, +5 DT, -1 PM e adiciona mais uma escola ao foco.'),
      ab(2, 'Afinidade com Maldição', 'Ao sofrer qualquer condição, role Arcanismo com MAG (DT 20) para ignorá-la (1× por condição no combate).'),
      ab(2, 'Veracidade Amaldiçoada', 'Você pode girar qualquer perícia que envolva CAR usando agora MAG.')
    ],
    mods: [
      { n: 'Magia é pros Fortes', t: 'Aumenta a DT de suas magias em +5, e recebe resistência a dano físico igual ao dobro da sua MAG.' },
      { n: 'Inventário Especial (MAG)', t: 'Pode trocar o atributo usado para calcular a sua capacidade de carga.' },
      { n: 'Admirador dos MODs', t: 'Seu limite de MODs aumenta em +3 e sempre que sobe de nível pode trocar um MOD reduzindo o custo pelo original.' },
      { n: 'Iniciativa Aprimorada (MAG)', t: 'Soma um atributo à sua escolha ao resultado dos seus testes de iniciativa.' },
      { n: 'Perícias As', t: 'Aumenta perícias iguais ao seu bônus de INT em +5 (não ataque/resistência), podendo ultrapassar o limite natural.' },
      { n: 'Reação Rápida', t: 'Recebe uma reação a mais por turno (+1 a cada 10 níveis).' }
    ], modcap: '6/8',
    mgdt: '46', mgnote: 'Círculo 1: 1 PM | Círculo 2: 5 PM | Círculo 3: 10 PM',
    mg: [
      { n: 'Aparatar', tp: 'Arcana 1 (Transmutação)', ex: 'Movimento', al: '30 ft', ta: 'Você', du: 'Instantânea', t: 'Você se teletransporta para qualquer direção que estiver olhando; 1/4 do nível vezes por cena como reação.' },
      { n: 'Compreensão', tp: 'Universal 1 (Adivinhação)', ex: 'Padrão', al: 'Toque', ta: '1 criatura ou texto', du: 'Cena', t: 'Entende idiomas, sentimentos de animais ou ouve pensamentos (Arcanismo anula).' },
      { n: 'Barreira de Ossos', tp: 'Universal 1 (Evocação)', ex: 'Padrão', al: 'Curto', ta: 'Linha de 10 ft', du: 'Cena', t: 'Cria ossos com 50 PV e 5 RD física. +3 PM: conjura como reação.' },
      { n: 'Accio', tp: 'Arcana 1 (Gravital)', ex: 'Padrão', al: 'Curto', ta: '1 objeto até 100kg', du: 'Instantânea', t: 'Convoca um item de longa distância para as mãos do bruxo.' },
      { n: 'Foco', tp: 'Divina 1 (Transmutação)', ex: 'Padrão', al: 'Pessoal', ta: 'Você', du: 'Instantânea', t: 'Recupera 3d6+2 PV ou retira uma condição negativa.' },
      { n: 'Tornar Azul', tp: 'Universal 2 (Transmutação)', ex: 'Movimento', al: 'Médio', ta: '1 ser', du: 'Sustentada', t: 'Alvo se move pela metade, não recebe bônus externos e fica Enjoado (VIG + Arcanismo DT Magia para sair).' },
      { n: 'Bola de Fogo', tp: 'Arcana 2 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Esfera de 15 ft', du: 'Instantânea', t: 'Causa 3d12 de dano de fogo na área (Acrobacia reduz à metade).' },
      { n: 'Conjurar Mortos-Vivos', tp: 'Universal 2 (Necromancia)', ex: 'Completa', al: 'Médio', ta: '6 mortos-vivos', du: 'Sustentada', t: 'Invoca 6 esqueletos (1 PV, 9m deslocamento, 1d8+2 trevas).' },
      { n: 'Espírito Vingativo', tp: 'Arcana 2 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Linha', du: 'Instantânea', t: 'Projétil de alma causa 4d10+5 de dano mágico (Acrobacia).' },
      { n: 'Apavorante gás do Bardo', tp: 'Divina 2 (Necromancia)', ex: 'Padrão', al: 'Médio', ta: 'Nuvem 25 ft raio', du: 'Instantânea', t: 'Causa 3d8+5 de dano de veneno e deixa Enjoado por 1 rodada (Atletismo reduz à metade).' },
      { n: 'Erupção Glacial', tp: 'Arcana 3 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Quadrado 6m', du: 'Instantânea', t: 'Causa 5d12+12 corte, 5d12+8 frio e deixa Caído (Acrobacia evita corte e queda).' },
      { n: 'Controlar Água', tp: 'Divina 3 (Transmutação)', ex: 'Padrão', al: 'Longo', ta: 'Esfera 30m raio', du: 'Cena', t: 'Congelar, Derreter, Enchente (+6 ft), Evaporar (9d12+10 fogo) ou Partir água.' }
    ],
    bio: "Posso ter acabado meus negócios no inferno, mas ainda tenho muito mais a almejar. Meu poder ainda é fraco demais para poder conquistar o cargo daquele que me libertou de minha punição divina. Mas isso não vai ser um problema, pelo o que parece as oportunidades aparecem para aqueles que mais precisam e merecem elas. Um pequeno grupo de indivíduos totalmente aleatórios e sem moral para se passarem de heróis? Que piada! Porém, uma piada divertida e bem útil para mim no momento.\n\nEm um jantar com minha família, lembro de ouvir um dos empregados de meu pai discutindo com o próprio. Na minha cabeça, aquilo era considerado uma sentença de morte, ninguém poderia falar assim com pessoas do nosso sangue. Porém, meu pai apenas recompensou a atitude rebelde desse funcionário, algo inesperado, mas, despertou uma curiosidade mórbida em mim, sobre qual seria o limite das pessoas, até onde uma pessoa tão nojenta e fraca como meu pai poderia aguentar desaforos…\n\nDurante um jantar, na minha grande e chique mansão, onde eu estava sozinho mais uma vez, saí atrás de algo para acender minha curiosidade novamente. Vi em um telão da cidade do pecado uma notícia urgente de um Hellhound com marcas estranhas em seu corpo causando caos e destruição. Quando cheguei lá, Lúcifer o expulsou e vi ele conversando com uma pessoa de roupas vermelhas e azuis, com uma aranha no peito. Irritado e motivado pela curiosidade, parti pra cima dessa pessoa atrás de seu dispositivo e…",
    frag: "“Quando eu comemorei o meu aniversário com os meus amigos pela primeira vez, aquela união, aquele conforto sem igual”\n\n“Me sentir vazio, me sentir q eu n pertencia a nenhum lugar, todos que eu amei me esquecerem e n se importarem comigo”\n\n“Quando eu vi um caso de injustiça, uma morte pela primeira vez, ver alguem sofrer por alguem poderoso, so por que esse algm poderoso queria se divertir com ela, e ele agredia todos do meu ambiente, incluindo eu... e n puder fazer nada, me sentir incapaz de fazer ele pagar as contas, sofrer as consequencias (isso foi numa epoca da escola) e juntamente com isso, ele me desprezava por conta de uma condição minha, e fazia muito bullying comigo”"
  }
};

const AMELIA = {
  id: 'u9', n: 'Amélia', sub: '', x: 20, y: 5, hp: 47, max: 54, c: '#8b2635', o: '', on: false, z: 1, lr: 5, cb: true, pc: true, grp: 'Heróis do Acaso', theme: 'herois', img: '/img/u_amelia.png',
  s: {
    idade: '22 anos', altura: '1,90 cm', gen: 'Feminino', esp: 'Anodita', cl: 'Mago Druídico', tal: 'Amigo dos Animais', deu: 'Os Guardiões',
    amb: 'Poder, Beleza, fama e reconhecimento', link: '',
    lv: 10, san: [32, 38], pe: [0, 0], pm: [69, 105],
    def: '17', esq: '22', ini: '', rd: '8 fisíca, 5 mágica', mov: '11 ft', cred: 0, pa: 3,
    at: [0, 2, 2, 2, -1, 4],
    sk: skills({ 'Acrobacia': '10', 'Arcanismo': '20', 'Atletismo': '5', 'Furtividade': '5', 'Intuição': '5',
      'Lidar com animais': '15', 'Medicina': '5', 'Percepção': '12', 'Persuasão': '5', 'Sobrevivência': '10' }),
    cap: '2,5/5',
    eq: [
      { n: 'Chaveiro Canalizador (0,2)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Tem a DT das suas habilidades ou magia aumentada em 2.' },
      { n: 'Chaveiro Absorsor (0,2)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Recebe 5 PM ao eliminar algum inimigo.' },
      { n: 'Laço da Vida (0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Quando entrar em morrendo, pode usar e sair de morrendo com 1 de vida.' },
      { n: 'Luva de Prata (0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Suas magias arcanas pessoais que concedem bônus na Defesa ou em testes de resistência têm esse bônus aumentado em +2.' },
      { n: 'Manto de Ectonurita (0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Suas propriedades místicas aumentam o dano de magias em um dado do mesmo tipo.' },
      { n: 'Tatuagem Iluminada (Arcanismo) (0)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Ganha +5 em Arcanismo sem contar no limite.' },
      { n: '2 Símbolos da Vida (0,3)', k: 'item', dm: '', cr: '', tp: '', md: '', t: 'Ao destruir, cura 4d8+4 de vida.' },
      { n: 'Celular Flip (0,5)', k: 'item', dm: '', cr: '', tp: '', md: '', t: '' }
    ],
    ab: [
      ab(0, 'Companheiro Animal (+5 Arcanismo / Modificado por Nascença)', 'Entende intenções e sentimentos de animais; possui melhor amigo animal que fornece +5 em Arcanismo e bônus de talento (Modificado por Nascença). Se morrer, perde 20 SAN permanentemente.'),
      ab(0, 'Modificado de Nascença', 'Obtém um MOD ignorando requisitos, mas começa com metade da Sanidade.'),
      ab(0, 'Ser de Mana', '+3 para identificar magias, +1 PM por nível, aprende 1 magia a cada 5 níveis e é imune a doenças e venenos.'),
      ab(0, 'Forma Anodita', 'Gasta 10 PM para assumir forma de pura energia: deslocamento de voo igual ao normal, RD física = MAG, ilumina como lâmpada e escolhe benefícios (+PM temp, +RD, -custo PM, +CD magia, +MAG+3 em testes, etc.).'),
      ab(0, 'Mana Oculta', 'Toda recompensa vale o triplo, mas caçadores de recompensa perseguem você mais frequentemente.'),
      ab(1, 'Conhecimento Arcano', 'Começa com 2 magias iniciais e aprende 1 magia a cada nível.'),
      ab(1, 'Ritual da Harmonia (Efeito Passivo)', 'Em ambiente natural regenera 3 PM e 2 PV por turno.'),
      ab(1, 'Companheiro Espiritual (Lobo Estelar)', 'Nível 1: age no turno. Nível 5: +2 ataque/defesa e investidas/voos curtos. Nível 10: usa habilidades até nível 3.'),
      ab(1, 'Aura da Vida Selvagem (Níveis 1 a 3)', 'Gasta 5/8/11 PM criando aura de 10/15/20 ft: aliados +2 DEF e 2 cura/turno, inimigos -2 acerto, remove 1 condição no nível 3.'),
      ab(1, 'Transmutação Selvagem (Níveis 1 a 5)', 'Assume formas animais (Rato, Falcão, Escorpião, Polvo, Lobo, Pantera, Tubarão, Urso, Pterossauro). Raças conhecidas: Humano, Oni, Feto Amaldiçoado, Maculado e Inseto.'),
      ab(2, 'Tenha Vontade', 'Gastando 8 PE, retira um efeito negativo que está te afetando.'),
      ab(2, 'Potência Verde', 'Recebe RD 5 contra magias e suas magias causam +1d10 de dano.'),
      ab(3, 'Aura Lacerante', 'Criatura agressiva a até 15 ft testa Atletismo com MAG (DT 25+Arcanismo) ou sofre Xd6+MAG de dano mágico.')
    ],
    mods: [
      { n: 'Magia é pros Fortes', t: 'Aumenta a DT de suas magias em +5, e recebe resistência a dano físico igual ao dobro da sua MAG.' },
      { n: 'Atributo Extra', t: 'Ganha +1 ponto de atributo instantaneamente para adicionar em qualquer atributo.' },
      { n: 'Magia Extra', t: 'Recebe +2 PM por nível.' },
      { n: 'Magia Complexa', t: 'Aumenta a DT de suas magias em +10, mas diminui a DT de outras habilidades não mágicas em -5.' }
    ], modcap: '4/5',
    mgdt: '56', mgnote: 'Círculo 1: 1 PM | Círculo 2: 5 PM | Círculo 3: 10 PM',
    mg: [
      { n: 'Aparatar', tp: 'Arcana 1 (Transmutação)', ex: 'Movimento', al: '30 ft', ta: 'Você', du: 'Instantânea', t: 'Teleporta para onde estiver olhando; 1/4 do nível vezes por cena como reação.' },
      { n: 'Compreensão', tp: 'Universal 1 (Adivinhação)', ex: 'Padrão', al: 'Toque', ta: '1 criatura ou texto', du: 'Cena', t: 'Entende idiomas, sentimentos de animais ou ouve pensamentos.' },
      { n: 'Detectar Ameaças', tp: 'Divina 1 (Adivinhação)', ex: 'Padrão', al: 'Pessoal', ta: 'Esfera de 50 ft', du: 'Instantânea', t: 'Percebe a presença e localização de criaturas hostis na área.' },
      { n: 'Mísseis Mágicos', tp: 'Arcana 1 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Até 3 criaturas', du: 'Instantânea', t: '3 setas de energia que causam 2d6+1d10+1 de dano mágico cada.' },
      { n: 'Névoa', tp: 'Universal 1 (Convocação)', ex: 'Padrão', al: 'Curto', ta: 'Nuvem 20 ft raio', du: 'Cena', t: 'Névoa espessa obscurece a visão (camuflagem a 10 ft, total a 15 ft).' },
      { n: 'Controlar Plantas', tp: 'Divina 1 (Transmutação)', ex: 'Padrão', al: 'Curto', ta: 'Quadrado 30 ft', du: 'Cena', t: 'Plantas enredam criaturas na área (Acrobacia anula) e criam terreno difícil.' },
      { n: 'Orientação', tp: 'Divina 1 (Adivinhação)', ex: 'Movimento', al: 'Curto', ta: '1 criatura', du: 'Cena', t: 'Alvo rola um dado adicional em perícias do atributo escolhido.' },
      { n: 'Mergulho Desolador', tp: 'Arcana 2 (Evocação)', ex: 'Padrão', al: 'Pessoal', ta: 'Círculo de 10 ft', du: 'Instantânea', t: 'Explosão de mana causa 6d12+1d10 na área (Acrobacia reduz à metade).' },
      { n: 'Espírito Vingativo', tp: 'Arcana 2 (Evocação)', ex: 'Padrão', al: 'Médio', ta: 'Linha', du: 'Instantânea', t: 'Projétil de alma causa 5d10+1d10+5 de dano mágico (Acrobacia).' },
      { n: 'Purificação', tp: 'Divina 2 (Evocação)', ex: 'Padrão', al: 'Toque', ta: '1 criatura', du: 'Instantânea', t: 'Remove uma condição negativa (Abalado, Apavorado, Cego, Envenenado, etc.).' },
      { n: 'Velocidade Arcana', tp: 'Arcana 2 (Transmutação)', ex: 'Padrão', al: 'Curto', ta: '1 criatura', du: 'Cena', t: 'Alvo realiza uma ação padrão ou de movimento adicional por turno.' },
      { n: 'Chuva Ácida', tp: 'Paranormal 3 (Paranormal)', ex: 'Padrão', al: 'Curta', ta: '60 ft raio', du: 'Instantânea', t: 'Chuva de lodo causa 8d12+1d10+18 de dano de morte e deixa fracos e vulneráveis.' },
      { n: 'Corpo Fantasma', tp: 'Paranormal 3 (Necromancia)', ex: 'Padrão', al: 'Pessoal', ta: 'Você', du: 'Sustentada', t: 'Concede +7+2 de defesa e 10+2 de RD a danos físicos.' }
    ],
    bio: "Paz, Serenidade e Harmonia. Eram sentimentos que eu sentia todo dia, algo que me faz muita falta hoje em dia. Momentos do passado não voltam mais, não sem ele. O Lobo Estelar me mostrou uma nova maneira de enxergar o mundo, porém, nada muda muito minha situação. Em planeta em planeta, busco encontrar ele e tentar aproveitar o que eles proporcionam, mas nada se compara.",
    frag: "Primeira lembrança envolvendo raiva pura: quando a injustiça da violência doméstica me atingiu com apenas 11 anos.\nFeliz: brincar de esconde esconde com meu pai e minha prima numa cabana no meio do mato.\nAgoniante: meu irmão me imobilizando e me prometendo de morte.\nMais triste: ver minha mãe chorando pela morte do meu pai."
  }
};

const CICATRIZ_ARSENAL = [
  { src: 'Àlvaro', n: 'Aura Lacerante', g: 3, t: 'Afiada e ardente, sua aura causa danos apenas no contato, tornando se um lugar difícil de se ficar. Uma criatura agressiva que terminar seu turno dentro de 15 fts de você deve realizar um teste de Atletismo com MAG (DT 25+Arcanismo). Em uma falha, ela recebe Xd6 + MAG de dano mágico, onde X é metade do seu nível. Em um sucesso, recebe metade do dano.' },
  { src: 'Àlvaro', n: 'Subir na hierarquia', g: 0, t: 'Os pecadores se fortalecem ao realizar pactos com demônios e humanos assim aumentando drasticamente seus poderes e capacidades assim lhes permitindo subir na hierarquia infernal. Sempre que o pecador realizar um pacto envolvendo almas ele sobe de nível (Os níveis que irá subir variam a critério do mestre). Também recebe imunidade a dano de fogo e no primeiro nível recebe 15 de resistência a um dano à sua escolha; a cada 10 níveis pode escolher outro tipo de dano para receber resistência.' },
  { src: 'Amélia', n: 'Companheiro Animal', g: 0, t: 'Você consegue entender as intenções e sentimentos de animais, e pode usar Lidar de Animais para mudar a atitude deles. Além disso, você possui um melhor amigo, um animal que cresceu com você e pelo qual tem profundo apego. Ele conta como um aliado que fornece +5 em uma perícia à sua escolha (aprovada pelo mestre). Quando você alcança nível 7, ele também passa a fornecer o bônus de um talento (aprovado pelo mestre). Por fim, quando você alcança o nível 15, ele fornece a habilidade de uma classe à sua escolha. Perder seu parceiro é muito doloroso: se ele morrer, você perde 20 pontos de Sanidade permanentemente, além de ficar perturbado até o fim da cena. (+5 em Arcanismo e fornece Modificado por Nascença)' },
  { src: 'Amélia', n: 'Forma Anodita', g: 0, t: 'Pode gastar 10 PM para assumir uma forma de mais pura energia; nessa forma recebe deslocamento de voo igual ao seu normal, RD física igual à sua MAG, passa a iluminar como uma lâmpada e escolhe um dos benefícios a seguir (escolhe ao se transformar):\n• Receber PM temporários igual ao seu nível+MAG. (V)\n• Receber RD física ou Mágica igual ao dobro da sua MAG.\n• Sempre que gasta PM diminui um quinto do seu nível no gasto.\n• Escolher um quarto do seu nível em habilidades e trocar seu custo por PM.\n• Aumentar a CD de suas magias em um valor igual à sua MAG. (V)\n• Somar sua MAG+3 em testes. (V)\n• Ao sofrer dano mágico recebe metade dele em PM ou PV temporários.\nA cada 5 níveis ao se transformar pode adicionar +1 benefício.' },
  { src: 'Amélia', n: 'Transmutação Selvagem', g: 1, t: 'Você altera sua forma para assumir características animais, melhorando suas capacidades físicas. Você pode escolher 4 formas animais pequenas, 3 formas animais médias e 2 formas animais grandes para se transformar à sua escolha; você ganha Características de Anatomia, PV e PE de acordo com a forma. Custa 8 PM para transformar em formas pequenas / 14 PM para formas médias / 20 PM para formas grandes, gasta ação de movimento e dura até o final da cena (máximo 5 vezes por combate). Além disso, 1 vez por dia pode ver um ser senciente e se transformar na raça dele o quanto você quiser, até descartar essa transformação por outra.' },
  { src: 'Burnet', n: 'Estrelas de Fogo', g: 0, t: 'Você recebe deslocamento de voo igual ao seu normal, e pode gastar 6 PM ou PE para realizar investidas com deslocamento de Voo gastando uma ação padrão (em vez de completa) e não sofrendo penalidades por isso. Recebe RD a dano de fogo e/ou calor igual ao seu nível+2 e é imune à condição em chamas.' },
  { src: 'Burnet', n: 'Feixes de Luz', g: 1, t: 'Você pode conjurar as magias Brilho, Luz e Disparo Frenesim e a cada 5 níveis pode aprender mais uma magia desde que ela cause dano ou efeitos provenientes de fogo ou luz ou tenha algo relacionado a isso em seu nome; alternativamente pode no lugar de uma magia aprender uma técnica de combate.' },
  { src: 'Esme Ralda', n: 'Arma Gem', g: 0, t: 'Gems possuem uma arma natural que elas invocam de acordo com sua personalidade e na qual combinaria mais com sua pedra. Escolha qualquer arma (exceto armas de fogo, explosivas ou especiais) para ser sua arma natural onde a cada 3 níveis o dano da arma aumenta em um passo de dano.' },
  { src: 'Esme Ralda', n: 'Manuseamento Perspicaz', g: 1, t: 'Penalidades de armaduras e equipamentos são reduzidas em 4 e causa +10 de dano por equipamento modificado ou equipamento especial (de acordo com o mestre) quando dá um ataque furtivo limitado por metade do seu nível.' },
  { src: 'Kira', n: 'Adaptação Viltrumita', g: 0, t: 'Uma quantidade de vezes totais em sua vida igual a um quinto do seu nível após entrar Morrendo Grave ou sofrer uma Consequência Grave (Perder um Membro) pode escolher um desses bônus:\n• Receber seu Nível de RD física.\n• Receber seu Nível em alguma Barra (PV ou PE).\n• Receber +2 em um Atributo (menos MAG) à sua escolha.\n• Receber um oitavo+2 do seu nível em 1d4 perícias.\n• Receber um sexto do seu nível em defesa.\nCada vez que escolhe o mesmo bônus para a mesma coisa o bônus é reduzido em um quarto ou pela metade caso não seja possível retirar um quarto.' },
  { src: 'Kira', n: 'Só se aprende com a dor (Efeito Passivo)', g: 1, t: 'Ao comprar essa habilidade, a cada efeito negativo que você tiver no seu personagem durante o combate, o dano dos ataques do personagem aumenta em +1D de dano. E ganha +1D de dano também ao estar com metade da vida máxima.' },
  { src: 'Kira', n: 'Frenesi de Combate', g: 1, t: 'Gastando 8 PE, pode ativar o modo de Frenesi, que dura 1d8 rodadas, onde você só poderá causar ataques, não podendo usar qualquer perícia mental ou magias. Os seus ataques passam a dar +12 no acerto, +25 no dano, +40 de vida temporária e fica imune a qualquer condição por 1d4 rodadas.' },
  { src: 'Kira', n: 'Resistência à Dor', g: 1, t: 'Enquanto estiver com o Frenesi de Combate ativo, ganhará 15 de RD a todos os danos físicos. Isso inclui corte, balístico, impacto, perfurante e etc…' },
  { src: 'Luiz Felipe', n: 'Simbionte', g: 0, t: 'Você pode se transformar na forma de simbionte sem precisar gastar ações; durante essa forma, você ganhará +90 de vida, +20 de PE, +1 em todos os atributos físicos, +5 em todos os testes físicos, 5 de RD a danos físicos, Imunidade a dano Balístico e acesso a habilidades exclusivas dessa forma. Mas em contrapartida, você toma 3x de dano de fogo e sonoro, além de que enquanto transformado, a próxima rodada é controlada pelo Simbionte e depois volta a ser você e assim por diante.' },
  { src: 'Luiz Felipe', n: 'Bolha', g: 0, t: 'Sua fisionomia lhe permite criar uma esfera de luz, que defende você de ataques externos. Gastando 8 PE e uma ação padrão, cria uma bolha com 60 de vida que evita ataques e caso passe por cima de alguém com ela, causa Xd12 de dano, onde X é a sua FOR.' },
  { src: 'Luiz Felipe', n: 'Cura Gem', g: 0, t: 'Seus fluidos corporais possuem uma capacidade anormal, onde eles são capazes de curar ferimentos e deixar feridas como novas. Gastando uma ação padrão, pode curar 5d12+MAG de vida de um ser adjacente.' },
  { src: 'Luiz Felipe', n: 'Armadura Corajosa', g: 1, t: 'Pode gastar 8 PM e sua reação para adicionar o seu Arcanismo em RD física ou pode gastar 12 PM para adicionar metade do seu Arcanismo (arredondado para baixo) na sua defesa.' },
  { src: 'Haddle', n: 'Físico Sapoide', g: 0, t: 'Pequeno, porém ágil, seu físico é de surpreender seus inimigos com habilidade e resiliência. Você recebe a Característica de Anatomia Corpo Minúsculo, recebe +5 em testes de acrobacia e atletismo, pode somar sua MAG ao invés de FOR em seus PE por nível.' },
  { src: 'Haddle', n: 'Anciãos da Força', g: 1, t: 'Para você Jedi é uma trilha de qualquer classe à sua escolha e caso escolha ela do mesmo jeito as habilidades têm o dobro de efeito, recebe sua MAG em Sanidade por nível, e enquanto sob o efeito de algum poder da força pode usar MAG como atributo para testes de ataque, cálculo de defesa e movimentação, e somatório de dano.' },
  { src: 'Haddle', n: 'Sense', g: 3, t: 'Ao usar essa habilidade não pode ser pego desprevenido por qualquer ser (exceto caso o inimigo tenha habilidade que anule essa) e fica imune às seguintes condições: Abalado, Alquebrado, Apavorado, Atordoado, Confuso, Desorientado, Encantado, Esmorecido, Fascinado, Ofuscado e Surpreendido. Custo 10 PM ou PE por rodada.' },
  { src: 'Haddle', n: 'Force Velocity', g: 3, t: 'Gastando 10 PM ou PE por rodada, ganha +24 ft de movimento, +4 em todos os ataques utilizando uma arma (de preferência um sabre de luz), ganha 1 reação a mais e passa a poder atacar com ação de movimento.' },
  { src: 'Nully', n: 'Vazio Controlado', g: 0, t: 'O Vazio se tornou um com você e você sabe como controlá-lo para lhe ajudar. Recebe a magia Foco ou a magia Vincular, todas as magias passam a causar dano mágico de Vazio, caso pegue as magias Espírito Vingativo, Mergulho Desolador e Espectros Uivantes elas se tornam automaticamente as versões Alma Sombria, Escuridão Descente e Grito do Abismo deles.' },
  { src: 'Nully', n: 'Devorador de Energia', g: 0, t: 'Tendo surgido da própria energia, você pode a devorar quando resiste a uma habilidade originada dela. Quando passa em um teste de resistência para resistir a uma habilidade mágica, você recebe 5 PMs temporários. Você pode receber energia temporária igual a um quarto do seu nível, por cena.' },
  { src: 'Nully', n: 'Golpe Sagrado', g: 1, t: 'Gastando 7 PE e ação de movimento, sua arma começa a causar +4D6 de dano angelical, demoníaco ou do mesmo dano (dependendo se o seu deus for benigno, neutro ou maligno), e também começa a atacar com atributo MAG, causa -3 na defesa do alvo e o alvo não pode ser curado por 2 turnos.' },
  { src: 'Nully', n: 'Aura do Bastião', g: 1, t: 'Sua aura é protetiva e auxilia seus aliados a não serem acertados. Todo aliado dentro de 10 ft de você recebe um bônus de +3 na DEF. No nível 10, esse bônus se torna +6, no nível 15 se torna +9 e no nível 20 se torna +12.' }
];

module.exports = {
  SKU, GROUPS, skills, CICATRIZ_ARSENAL,
  presets: () => [KIRA, ESME_RALDA, AYO, CICATRIZ, ESME, NULLY, RALDA, ALVARO, AMELIA].map(x => JSON.parse(JSON.stringify(x)))
};
