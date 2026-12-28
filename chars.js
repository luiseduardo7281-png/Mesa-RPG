// Personagens prontos (fichas do playtest) – dados lidos das fichas em PDF.
const STD=['Acrobacia','Animais','Aptidão','Atletismo','Bruxaria','Crime','Disciplina','Enganação','Furtividade','Inspecionar','Intimidar','Intuição','Luta','Medicina','Ofício','Percepção','Persuasão','Pontaria','Sobrevivência','Vigor'];
const SK2_NAMES=['Acrobacia','Aptidão','Atletismo','Crime','Disciplina','Enganação','Furtividade','Intimidar','Intuição','Luta','Máquinas','Medicina','Ocultismo','Percepção','Persuasão','Pesquisar','Pontaria','Sobrevivência','Tecnologia','Vigor'];
const SKG_NAMES=['Acrobacia','Atletismo','Crime','Furtividade','Luta','Pontaria','Vigor','Aptidão','Inspecionar','Máquinas','Medicina','Ocultismo','Percepção','Sobrevivência','Tecnologia','Carisma','Disciplina','Enganação','Intimidar','Intuição'];
const mkg=(d,ren={})=>SKG_NAMES.map((n,i)=>({n:ren[n]||n,d:d[i]}));
const mk2=(d,ren={})=>SK2_NAMES.map((n,i)=>({n:ren[n]||n,d:d[i]}));
const mk=(d,ren={})=>STD.map((n,i)=>({n:ren[n]||n,d:d[i]})).filter(k=>k.n!=='Bruxaria');
const CORE={
 executor:{n:'Ímpeto',t:'Você possui uma barra de ímpeto, com cinco espaços. Sempre que faz um teste e falha, você preenche um espaço na barra de ímpeto. Como uma ação livre, você pode gastar espaços da barra de ímpeto para receber benefícios.\n• 1 espaço: você recebe +d4 em um teste.\n• 3 espaços: você aumenta um atributo em um passo até o fim da cena.\n• 3 espaços: em cenas de conflito, você faz uma ação extra.\nNo fim da cena, sua barra de ímpeto esvazia.'},
 vigilante:{n:'Prontidão',t:'Uma vez por rodada, quando você ou outro ser em alcance curto faz um teste, você pode gastar 2 PD para rolar novamente, ou para fazer o outro ser rolar novamente, um dos dados do teste cujo resultado não tenha sido 1.\nAlém disso, em combates, você pode fazer sua ação na fase dela ou em fases posteriores, e após qualquer ação daquela fase já ter sido rolada.'},
 analista:{n:'Análise',t:'Você pode gastar uma ação para receber 2 marcadores de análise.\n• Quando faz um teste, pode gastar quantos marcadores quiser após rolar os dados. Para cada marcador gasto, pode mudar o resultado de um dado em +1 ou –1 (até o máximo do dado).\n• Você pode acumular no máximo 4 marcadores de análise e, no fim da cena, perde quaisquer marcadores não usados.'}
};
const rel=(n,p,l,t)=>({n,p,l,t});
const P=(o)=>({cl:'executor',or:'',lv:1,ag:0,ds:'',at:[6,6,6],up:[0,0,0],sk:[],pd:[10,10],im:0,an:0,ar:0,ab:[],eq:[],rl:[],bio:'',...o});
function presets(){
 const T=[
 {id:'t1',n:'Cormac',sub:'Coluim',x:3,y:4,hp:17,max:17,c:'#b5483a',o:'',s:P({cl:'executor',or:'Aristocrata',ag:22,ds:'Andarilho com postura e equipamento aristocráticos.',at:[8,8,6],pd:[15,15],ar:2,
  rl:[rel('RHIONA',1,'ADMIRAÇÃO','Respeita a autoridade natural da ferreira, vendo nela o tipo de líder que ele foi incapaz de ser.'),rel('ROWAN',0,'NEUTRO','Admira a liberdade total que o caçador tem nos ermos.'),rel('MUIRENN',0,'NEUTRO','Mantém distância da curandeira, temendo que seus óleos e visões revelem sua verdadeira identidade.'),rel('CAVAN',2,'VÍNCULO','Encontra no monge a única companhia intelectual da vila, embora tema que ele descubra seu segredo.'),rel('MALIK',1,'AFINIDADE','Gosta de ouvir as histórias de quem veio de longe, mas não pode compartilhar seu próprio passado.'),rel('SIRA',0,'NEUTRO','Nota que ela também esconde algo de seu passado e prefere não cruzar seu caminho.'),rel('SORCHA',1,'CONFIANÇA','Aprendeu desde cedo a confiar em soldados.')],
  sk:(()=>{const a=mk([4,4,6,6,4,4,8,4,6,6,4,4,8,4,6,6,6,4,4,8]);a.splice(2,1,{n:'Aptidão (Erudição)',d:6},{n:'Aptidão (Guerra)',d:6},{n:'Aptidão (Nobreza)',d:6});return a})(),
  ab:[CORE.executor,{n:'Herança',t:'Sua categoria de riqueza aumenta em 1*.\n*As regras de compra de itens serão apresentadas futuramente. Na prática, por hora isso significa que Cormac começa com itens melhores.'},{n:'Plano Estratégico',t:'Você pode gastar uma ação e 3 PD para elaborar um plano de ação. Faça um teste de Aptidão (Guerra) contra DT 7. Se passar, você e os seus aliados recebem d6, +d6 para cada 3 pontos pelos quais o resultado do teste exceder a DT, que podem gastar em quaisquer testes até o fim da cena.'}],
  eq:[{n:'Espada forjada em castelo',k:'c',dm:'RA+3',t:'Quando ataca com ela, você consegue um sucesso crítico com dois valores 5 ou mais.'},{n:'Cota de malha',k:'i',dm:'',t:'Fornece 2 pontos de armadura, mas reduz Furtividade em 1 passo.'}]})},
 {id:'t2',n:'Rhiona',sub:'Mac Tuirenn',x:5,y:6,hp:22,max:22,c:'#c79a2b',o:'',s:P({cl:'analista',or:'Ferreira',ag:23,at:[10,6,6],pd:[12,12],
  ds:'Filha do ferreiro, detém o raro conhecimento da metalurgia e prestígio na comunidade.',
  sk:mk([4,4,4,8,4,4,6,4,4,4,4,4,10,4,8,6,6,4,4,8],{Ofício:'Ofício (Metalurgia)'}),
  ab:[CORE.analista,{n:'Leitura de Combate',t:'Em combate, sempre que você gastar uma ação para se defender, você recebe um marcador de análise.'},{n:'Segredo do Aço',t:'Você sabe usar equipamentos marciais. Além disso, se estiver vestindo um item que forneça pontos de armadura, o item fornece 1 ponto de armadura adicional.'}],
  eq:[{n:'Martelo de forja',k:'c',dm:'RA+3',t:'Arma corpo a corpo.'},{n:'Tenaz de ferreiro',k:'i',dm:'',t:''}],
  rl:[rel('ROWAN',1,'CONFIANÇA','É quem lhe traz o minério de ferro do pântano.'),rel('MUIRENN',0,'NEUTRO','Soube de enfermos que foram tratados pela curandeira.'),rel('CAVAN',2,'AMIZADE','Passam horas debatendo contabilidade.'),rel('MALIK',1,'ADMIRAÇÃO','Gosta de ouvir as histórias que ele traz de terras distantes.'),rel('SIRA',0,'NEUTRO','Aguarda ela se recuperar do naufrágio para fazer perguntas.'),rel('SORCHA',1,'RESPEITO','Reconhece a importância de sua vigilância.'),rel('CORMAC',1,'CURIOSIDADE','Pergunta-se de onde vem a espada que carrega.')]})},
 {id:'t3',n:'Rowan',sub:'Lobo Castanho',x:7,y:4,hp:20,max:20,c:'#4f8a5b',o:'',s:P({cl:'vigilante',or:'Adestrador',ag:25,at:[8,8,6],pd:[12,12],
  ds:'Aprendiz do caçador da vila, tem a companhia de um lobo enorme e leal.',
  sk:mk([4,8,4,6,4,4,4,4,6,4,4,4,6,6,4,8,4,10,8,6]),
  ab:[CORE.vigilante,{n:'Esquiva',t:'Uma vez por rodada, quando sofre um ataque, pode fazer um teste de Acrobacia (d8+d4) oposto ao teste de ataque como uma ação livre. Se vencer, evita o ataque.'},{n:'Espectro, o Lobo',t:'Você possui um parceiro lobo que fornece +d6 em testes de ataque corpo a corpo (use Bônus +d6). Porém, se o dado do lobo rolar 1, ele terá se machucado e não poderá mais ajudá-lo pelo resto da cena.'}],
  eq:[{n:'Arco curto de teixo',k:'d',dm:'RA+1',t:'Arma à distância.'},{n:'Lança de javali',k:'c',dm:'RA+2',t:'Fornece um aumento de passo no primeiro ataque da cena.'}],
  rl:[rel('RHIONA',1,'DEVER','A ferreira é importante para a vila e deve ser protegida.'),rel('MUIRENN',2,'CUMPLICIDADE','Têm em comum o modo de vida apartado da vila.'),rel('CAVAN',0,'NEUTRO','O monge traz bons conselhos aos camponeses.'),rel('MALIK',0,'NEUTRO','O jeito bisbilhoteiro do andarilho não chega a incomodar.'),rel('SIRA',0,'NEUTRO','Só se viram uma vez.'),rel('SORCHA',0,'NEUTRO','Acha os rastros da passagem dela chamativos demais.'),rel('CORMAC',1,'TRANQUILIDADE','Sabe de onde ele vem pelos espinhos grudados em suas roupas, mas não o considera uma ameaça.')]})},
 {id:'t4',n:'Muirenn',sub:'da Lua Pálida',x:9,y:6,hp:15,max:15,c:'#7a5aa6',o:'',s:P({cl:'executor',or:'Herborista',ag:21,at:[8,8,8],pd:[17,17],
  ds:'Bruxa do bosque. Dizem ser filha das fadas. Possui conhecimentos de ervas e tradições ancestrais.',
  sk:mk([4,4,8,6,8,4,6,4,4,6,6,6,4,8,4,4,4,4,8,6],{Aptidão:'Aptidão (Folclore)'}),
  ab:[CORE.executor,{n:'Arsenal de Herborista',t:'Você possui uma pequena bolsa contendo preparados medicinais. Para usar o item, escolha um alvo e gaste uma ação. Cada item é de uso único.\n• Tônico de urtiga-feroz: o alvo recebe aumento de passo no atributo Físico por uma cena.\n• Bálsamo de confrei: o alvo recupera 2d4 PV (se for outro ser, ele precisa ficar parado nesta rodada).\n• Pote de vespa: teste de Sobrevivência para um ataque à distância, dano RA+1. Se o alvo sobreviver, perde sua próxima ação espantando as vespas.'}],
  eq:[{n:'Faca ritualística',k:'c',dm:'RA+0',t:'Arma corpo a corpo.'},{n:'Maleta de medicamentos',k:'i',dm:'',t:''}],
  rl:[rel('RHIONA',0,'NEUTRO','Não gosta de armas de metal, mas sabe que são necessárias.'),rel('ROWAN',2,'AMIZADE','Ao contrário do restante da vila, não tem medo do lobo.'),rel('CAVAN',0,'NEUTRO','Desaprova a doutrina escrita do monge, mas não a odeia.'),rel('MALIK',0,'NEUTRO','O julga tolo, mas não perigoso.'),rel('SIRA',0,'NEUTRO','Sabe que ela já se recuperou do naufrágio, mas finge debilidade.'),rel('SORCHA',0,'NEUTRO','Duvida que a guarda a protegeria de algum perigo.'),rel('CORMAC',0,'NEUTRO','Só mais um forasteiro sendo bem recebido na vila que a desamparou.')]})},
 {id:'t5',n:'Cavan',sub:'Do Mosteiro do Olmo Cinzento',x:11,y:4,hp:15,max:15,c:'#8a6a3f',o:'',s:P({cl:'analista',or:'Professor',ag:26,at:[6,10,6],pd:[15,15],
  ds:'Irmão. Monge enviado à vila como educador, contabilista e guia espiritual. Embora seja um erudito, seu corpo foi forjado pelo trabalho braçal no mosteiro.',
  sk:mk([6,4,6,10,6,4,8,4,4,8,4,6,8,6,4,6,4,4,4,6],{Aptidão:'Aptidão (Erudição)'}),
  ab:[CORE.analista,{n:'Curandeiro',t:'Você pode gastar uma ação e 2 PD para curar um aliado. Faça um teste de Medicina (DT 7). Se passar, você cura PV do aliado iguais à RA do teste. Você só pode usar este poder em um mesmo alvo uma vez por cena.'},{n:'Mentoria',t:'Quando ajuda outro personagem, você pode fazer um teste da perícia que usou para ajudar contra DT 7. Se passar, o personagem ajudado pode substituir um dos dados rolados por ele pela sua rolagem alta.'}],
  eq:[{n:'Porrete',k:'c',dm:'RA+1',t:'Arma corpo a corpo.'}],
  rl:[rel('RHIONA',3,'GRANDE AFEIÇÃO','Sentimento conflitante com seus votos monásticos.'),rel('ROWAN',0,'NEUTRO','Espera um dia poderem conversar melhor.'),rel('MUIRENN',0,'NEUTRO','Desaprova a tradição da curandeira, mas não a odeia.'),rel('MALIK',1,'ADMIRAÇÃO','Interesse pelo conhecimento trazido de outras terras.'),rel('SIRA',0,'NEUTRO','Aguarda ela se recuperar do naufrágio para fazer perguntas.'),rel('SORCHA',0,'NEUTRO','Acredita que ela já sofreu muito.'),rel('CORMAC',1,'DISCRIÇÃO','Reconhece seu sotaque de nobre bretão, mas não contou a ninguém.')]})},
 {id:'t6',n:'Malik',sub:'ibn Qamar',x:13,y:6,hp:15,max:15,c:'#3f7cac',o:'',s:P({cl:'executor',or:'Explorador',ag:24,at:[6,6,10],pd:[19,19],
  ds:'Andarilho árabe em busca das maravilhas e horrores nas fronteiras do mundo conhecido.',
  sk:mk([4,4,8,6,4,4,6,4,4,6,4,4,4,4,4,10,6,8,6,4],{Aptidão:'Aptidão (Erudição)'}),
  ab:[CORE.executor,{n:'Ímpeto Fervilhante',t:'No início de cada cena, você preenche um espaço de sua barra de ímpeto.'}],
  eq:[{n:'Arco composto de Al-Andalus',k:'d',dm:'RA+1',t:'Arma à distância.'},{n:'Diário de viagem',k:'i',dm:'',t:''}],
  rl:[rel('RHIONA',0,'NEUTRO','Gosta de tê-la como ouvinte de suas histórias.'),rel('ROWAN',0,'NEUTRO','Interessado em seu lobo e as superstições que o cercam.'),rel('MUIRENN',1,'ADMIRAÇÃO','Fascinado por seu conhecimento ancestral exótico.'),rel('CAVAN',1,'ADMIRAÇÃO','Fascinado por sua caligrafia e didática.'),rel('SIRA',1,'CURIOSIDADE','Enche-a de perguntas pessoais em toda oportunidade.'),rel('SORCHA',0,'NEUTRO','Sente-se oprimido pelo olhar desconfiado dela.'),rel('CORMAC',1,'CURIOSIDADE','Admira seu vocabulário.')]})},
 {id:'t7',n:'Sira',sub:'Cissé',x:15,y:4,hp:20,max:20,c:'#2f7f7a',o:'',s:P({cl:'vigilante',or:'Viking',ag:27,at:[8,6,8],pd:[12,12],
  ds:'Náufraga que chegou à vila recentemente. Tudo que se sabe de seu passado é que veio de muito longe.',
  sk:mk([6,4,6,6,4,8,4,4,10,4,4,4,8,4,4,6,4,4,4,6],{Aptidão:'Aptidão (Erudição)'}),
  ab:[CORE.vigilante,{n:'Antecipação Tática',t:'No início de qualquer combate, você pode gastar 2 PD. Se fizer isso, ganha uma rodada na qual pode agir antes dos demais personagens e NPCs.'},{n:'Sorrateiro',t:'Quando faz um teste usando Crime ou Furtividade, você pode gastar 3 PD para receber +d8 no teste (use Bônus +d8).'}],
  eq:[{n:'Machado de batalha nórdico',k:'c',dm:'RA+3',t:'Arma corpo a corpo.'}],
  rl:[rel('RHIONA',1,'ANSEIO','Deseja usar o poder social da ferreira para voltar para o mar.'),rel('ROWAN',0,'NEUTRO','Só se viram uma vez.'),rel('MUIRENN',1,'GRATIDÃO','A curandeira tratou suas feridas após o naufrágio.'),rel('CAVAN',1,'ANSEIO','Deseja usar o poder religioso do monge para voltar para o mar.'),rel('MALIK',0,'NEUTRO','Não gosta de suas perguntas desnecessárias.'),rel('SORCHA',1,'RESPEITO','Reconhece a força da guerreira e sabe que pode contar com ela em uma luta.'),rel('CORMAC',1,'EMPATIA','Suspeita que o jovem esteja escondendo algo, o que os torna iguais.')]})},
 {id:'t8',n:'Sorcha',sub:'Roth',x:17,y:6,hp:22,max:22,c:'#9a4f6b',o:'',s:P({cl:'vigilante',or:'Talentosa',ag:28,ar:1,at:[8,6,8],pd:[14,14],
  ds:'Guarda de Ballynyr. Veterana de lutas contra saqueadores, mantém a ordem com mão firme e poucas palavras.',
  sk:mk([4,4,4,8,4,4,8,4,4,4,4,6,8,6,4,6,4,4,4,8]),
  ab:[CORE.vigilante,{n:'Guardiã',t:'Você recebe +1 PV por patamar (já anotado na ficha) e, uma vez por rodada, quando um aliado em alcance curto sofre um ataque, pode gastar 2 PD para se tornar o alvo deste ataque.'},{n:'Instinto de Sobrevivência',t:'Se você estiver com metade ou menos de seus PV máximos, recebe um aumento de passo em todos os testes.'}],
  eq:[{n:'Lança',k:'c',dm:'RA+2',t:'No primeiro ataque contra um inimigo que ainda não o atacou, você recebe um aumento de passo.'},{n:'Escudo',k:'i',dm:'',t:'Se perder um teste oposto de ataque, mas seu teste somar pelo menos 7, reduz a sua rolagem baixa do dano recebido.'},{n:'Elmo aberto',k:'i',dm:'',t:'Fornece 1 ponto de armadura, mas reduz Percepção em um passo; já contabilizado nas perícias.'}],
  rl:[rel('RHIONA',2,'RESPEITO','Admira sua dedicação à forja e depende de suas armas para proteger Ballynyr.'),rel('ROWAN',0,'NEUTRO','Respeita suas habilidades nos ermos, mas prefere manter distância do lobo…'),rel('MUIRENN',2,'ADMIRAÇÃO','Reverencia as artes da floresta, e reconhece o valor de seus remédios.'),rel('CAVAN',1,'PROTEÇÃO','Acha o monge ingênuo para o mundo real e busca resguardá-lo.'),rel('MALIK',0,'NEUTRO','Acha o andarilho curioso demais para o próprio bem, mantendo-o sob vigilância.'),rel('SIRA',0,'SUSPEITA','Reconhece o olhar de uma combatente marítima e não acredita em sua história de fragilidade.'),rel('CORMAC',1,'SUSPEITA','Acha as mãos limpas, a postura nobre e o sotaque estrangeiro do rapaz incompatíveis com a história de simples andarilho.')]})}
,
 {id:'t9',n:'Ravi',sub:'Pompeou Schimdt',x:19,y:4,hp:16,max:16,c:'#5b6f82',o:'',s:P({cl:'vigilante',or:'Adolescente',ag:16,at:[8,6,4],pd:[12,12],
  ds:'Estudante do 3º ano no CMPA, trabalha à noite em uma locadora de filmes e jogos e sonha com o curso de Jornalismo na Federal.',
  sk:mk([6,4,8,6,4,4,8,4,6,4,6,4,6,4,4,6,4,4,6,6],{Aptidão:'Aptidão (Milícia)'}),
  ab:[CORE.vigilante,
   {n:'Formação Militar',t:'Anos de ordem unida e instrução no Colégio Militar de Porto Alegre ensinaram Ravi a manter a postura e a agir sob comando. Uma vez por cena, como uma ação livre, você pode gastar 2 PD para dar uma ordem a um aliado em alcance curto (ou a si mesmo): o alvo recebe um aumento de passo no próximo teste de Atletismo, Vigor, Disciplina ou Luta que fizer até o fim da rodada.'},
   {n:'Não Me Calo',t:'O medo não cala a voz que a mãe lhe deu. Sempre que você vence o pavor (quando o resultado do seu dado de pavor for 1 e o efeito de medo termina), você recebe +1 passo em todos os testes (aumento de passo) até o fim da cena.'}],
  eq:[{n:'Tonfa',k:'c',dm:'RA+1',t:'Arma corpo a corpo. Fornece +1 na defesa.'},{n:'Kit de sobrevivência',k:'i',dm:'',t:''}],
  rl:[rel('CARLA',3,'SAUDADE','Mãe, falecida. Ensinou Ravi a ter orgulho de quem é e o protegeu com o próprio corpo.'),rel('FERNANDO',0,'DISTÂNCIA','Pai, oficial do Exército. Recusa-se a chamar de racismo o crime que matou sua esposa.'),rel('PALMARES',2,'MILITÂNCIA','Grupo dos Palmares: estudantes, operários e militantes negros que lutam contra a ditadura e por igualdade racial.')]})}
,
 {id:'t10',n:'Rafael',sub:'"Alejandro"',x:21,y:4,hp:14,max:14,c:'#c26a2a',o:'',s:P({cl:'executor',or:'Músico',ag:22,at:[6,8,8],pd:[16,16],
  ds:'Cantor e músico de Porto Alegre, expulso de casa e perseguido pela ditadura militar.',
  sk:mk([6,4,10,6,4,4,6,6,6,6,4,8,6,4,4,6,8,4,8,4],{Aptidão:'Aptidão (Cultura)'}),
  ab:[CORE.executor,
   {n:'Ouviu-se Falar',t:'Sendo um artista conhecido por alguns anos tocando por aí, as pessoas já conhecem um pouco seu nome. Uma vez por cena, gastando 3 PD você pode fazer uma pessoa conhecer você pelas suas músicas, fornecendo +d6 em todos os testes relacionados a essa pessoa ou com essa pessoa.'},
   {n:'Minha música, minha voz',t:'Sua música é como sua voz, ela ajuda a expressar seus sentimentos e libertar os sentimentos dos outros em meio a tanta repressão. Uma vez por dia, pode escolher uma pessoa e tocar uma música para ela, fazendo ela recuperar 2d4 PD.'}],
  eq:[{n:'Violão',k:'c',dm:'RA+1',t:'Arma corpo a corpo. Possui uma chance de 1 em 1d10 de quebrar ao ser usado como arma.'},{n:'Identidade falsa',k:'i',dm:'',t:'Pode ser usada para passar em um teste de Persuasão ou Enganação automaticamente.'}],rl:[]})},
 {id:'t11',n:'Marlene',sub:'Matos',x:21,y:6,hp:14,max:14,c:'#d86a8f',o:'',s:P({cl:'analista',or:'Estudante de enfermagem',ag:0,at:[6,10,6],pd:[12,12],
  ds:'Estudante de enfermagem.',
  sk:mk([6,4,6,6,4,6,8,8,6,8,4,10,4,10,6,8,8,4,6,4],{Aptidão:'Aptidão (Cultura)'}),
  ab:[CORE.analista,
   {n:'Medicina Avançada',t:'Seus estudos e esforços no curso de enfermagem são recompensados com os sorrisos de seus pacientes. Enquanto estiver com uma maleta de primeiros socorros, toda vez que for fazer um teste de Medicina em um ser para tirar ele de morrendo, recupera RA+3 de vida dele.\nAlém disso, pode gastar um uso do kit para recuperar 2d6 de vida de alguém.'},
   {n:'Análise Emudecida',t:'A sua voz nunca é normalmente ouvida, e você já se acostumou com isso, mas isso não diz que ela não pode causar efeito. Todo começo de cena, gira 1d4 e recebe metade do resultado (arredondado para cima) em marcadores de análise.'}],
  eq:[{n:'Bisturi',k:'c',dm:'RA+0',t:'Arma corpo a corpo.'},{n:'Maleta médica',k:'i',dm:'',t:'3 usos.'},{n:'Analgésicos',k:'i',dm:'',t:'Fornece +2d4 de vida ou PDs temporários que acabam no final da cena.'}],rl:[]})},
 {id:'t12',n:'Alan',sub:'Baker',x:21,y:8,hp:22,max:22,c:'#a3a33a',o:'',s:P({cl:'executor',or:'Lutador',ag:0,at:[10,6,6],pd:[12,12],
  ds:'',
  sk:mk([8,4,6,8,4,4,4,4,8,6,8,6,10,4,6,6,6,4,10,8],{Aptidão:'Aptidão (Cultura)'}),
  ab:[CORE.executor,
   {n:'Inquebrável',t:'Sua vida foi apanhar de todos os lados, mas isso nunca calou você. Você recebe +1d8 em testes de lesão ou trauma.'},
   {n:'Mão Pesada',t:'Seu corpo passou por imensos desafios para chegar onde está. Quando for atacar usando os punhos, em vez de utilizar a RB, passa a utilizar a RA e recebe +1 em dano corpo a corpo.'}],
  eq:[{n:'Punhos (desarmado)',k:'c',dm:'RA+1',t:'Ataque desarmado. Pela habilidade Mão Pesada usa a RA (em vez da RB) e +1 em dano corpo a corpo. Com o soco inglês: RA+2.'},{n:'Soco inglês',k:'i',dm:'',t:'Causa +1 em danos desarmados.'},{n:'Bandagens',k:'i',dm:'',t:'2 bandagens. Cada uma recupera 2d4 de vida de alguém.'}],rl:[]})},
 {id:'t13',n:'Beatriz',sub:'"Bia" Ferrante',x:21,y:10,hp:14,max:14,c:'#e4806a',o:'',s:P({cl:'vigilante',or:'',ag:0,at:[6,6,10],pd:[20,20],
  ds:'',
  sk:mk([6,6,8,6,4,4,8,8,4,6,4,8,4,4,4,8,10,4,6,6],{Aptidão:'Aptidão (Cultura)'}),
  ab:[CORE.vigilante,
   {n:'Rostinho Lindo',t:'Aprendeu desde cedo a conversar e persuadir as pessoas com boas maneiras e uma voz delicada e educada. Gastando 3 PD pode tentar convencer uma pessoa a fazer alguma coisa para você rolando um teste de Persuasão (DT 7 para pessoas neutras em relação a você e DT 10 para pessoas hostis). Se passar, a pessoa pode realizar a ação recebendo +1d6 no teste dela, mas se mesmo assim ela se recusar a fazer, vai ter uma redução de passo em todos os testes até o próximo turno.'},
   {n:'Campo Semântico',t:'Você cresceu vivendo entre conversas e mentiras, saber o que uma pessoa está pensando não é uma tarefa difícil para você. Gastando 3 PD pode saber quais são as intenções de uma pessoa a sua escolha e o que ela quer fazer. Em jogo, é como uma dica do mestre para você sobre como lidar com a pessoa ou saber se ela está mentindo, mas existem outros tipos de usos criativos para ela.'}],
  eq:[{n:'Espelho de bolsa',k:'i',dm:'',t:'Uma vez por dia, pode usar para ajudar a retocar sua aparência e ganhar +1d6 em um teste de Emoção.'},{n:'Dinheiro da mesada',k:'i',dm:'',t:'Pode utilizar para comprar coisas mais caras que outros personagens não conseguem, como serviços de carro ou qualquer outra coisa.'},{n:'Diário pessoal',k:'i',dm:'',t:''}],rl:[]})},
 {id:'t14',n:'Moacir',sub:'dos Santos',x:21,y:12,hp:10,max:10,c:'#6f9bd1',o:'',s:P({cl:'vigilante',or:'Taxista',ag:45,at:[6,10,6],pd:[14,14],
  ds:'Taxista em Porto Alegre, viúvo. Escuta mais do que fala e raramente deixa algo passar despercebido.',
  sk:mk([4,4,6,6,4,4,6,4,4,6,4,6,4,4,6,8,6,4,6,6],{Aptidão:'Aptidão (Cultura)'}),
  ab:[CORE.vigilante,
   {n:'Histórias Passageiras',t:'Você já levou muitas pessoas no seu carro e algumas delas lhe contaram coisas bem interessantes. Gastando 3 PD, uma vez por cena, pode aumentar um passo de uma perícia a sua escolha ou trocar a sua perícia de Aptidão por outra até o fim da cena.'},
   {n:'Melhor Amigo',t:'Graças ao seu trabalho, você sabe que precisa cuidar do seu carro e tratar ele com o máximo cuidado. Você inicia o RPG com um carro, podendo reduzir o tempo de locomoção entre lugares.'}],
  eq:[{n:'Chave do carro',k:'i',dm:'',t:'Permite utilizar seu carro.'},{n:'Chave inglesa',k:'c',dm:'RA+1',t:'Arma corpo a corpo.'}],
  rl:[rel('HELENA',3,'SAUDADE','Esposa, falecida há cerca de cinco anos, vítima da violência da repressão. Moacir raramente fala sobre ela.')]})},
 {id:'t15',n:'Victor',sub:'',x:3,y:8,hp:14,max:14,c:'#3f7cac',o:'',grp:'Ídolo de Pedra',s:P({cl:'vigilante',or:'Professor',lv:2,at:[8,6,8],pd:[14,14],
  sk:mk2([4,6,6,4,6,4,4,4,4,4,4,4,4,6,4,8,4,4,4,6],{Aptidão:'Aptidão (Humanas)'}),
  ab:[
   {n:'Mentoria',t:'Quando ajuda outro personagem, você pode fazer um teste da perícia que usou para ajudar contra DT 7. Se passar, o personagem ajudado pode substituir um dos dados rolados por ele pela sua rolagem alta.'},
   {n:'Prontidão',t:'No início de qualquer conflito, você pode gastar 3 PD. Se fizer isso, ganha uma rodada na qual pode agir antes dos demais personagens e NPCs.'}
  ]})},
 {id:'t16',n:'Kênia',sub:'',x:5,y:8,hp:12,max:12,c:'#c79a2b',o:'',grp:'Ídolo de Pedra',s:P({cl:'analista',or:'Profissional de Escritório',lv:2,at:[6,10,6],pd:[12,12],
  sk:mk2([6,6,6,4,6,4,4,4,6,4,4,4,4,6,4,6,4,4,8,6],{Aptidão:'Aptidão (Atualidades)'}),
  ab:[
   {n:'Avaliação',t:'Você pode gastar uma ação e 2 PD para observar um ser ou um ambiente. Você recebe 2d4 que pode usar em testes relativos àquele ser ou ambiente (você pode usá-los como quiser, recebendo +2d4 em um teste ou +1d4 em dois testes). Você não pode acumular mais do que dois dados bônus por esta habilidade.'},
   {n:'Conhecimento Técnico',t:'Você possui uma perícia mental aumentada para d6 (este aumento já está contabilizado na ficha).'}
  ]})},
 {id:'t17',n:'Eloísa',sub:'',x:7,y:8,hp:12,max:12,c:'#9a4f6b',o:'',grp:'Ídolo de Pedra',s:P({cl:'analista',or:'Artista',lv:2,at:[8,8,6],pd:[14,14],
  sk:mk2([6,4,4,6,6,4,4,4,8,4,4,4,4,6,4,6,4,4,6,4]),
  ab:[
   {n:'Avaliação',t:'Você pode gastar uma ação e 2 PD para observar um ser ou um ambiente. Você recebe 2d4 que pode usar em testes relativos àquele ser ou ambiente (você pode usá-los como quiser, recebendo +2d4 em um teste ou +1d4 em dois testes). Você não pode acumular mais do que dois dados bônus por esta habilidade.'},
   {n:'Foco Emocional',t:'Quando faz um teste emocional, você pode gastar 2 PD para receber +1d4 no teste.'}
  ]})},
 {id:'t18',n:'Edgar',sub:'',x:9,y:8,hp:18,max:18,c:'#b5483a',o:'',grp:'Ídolo de Pedra',s:P({cl:'executor',or:'Operário',lv:2,at:[10,6,6],pd:[10,10],
  sk:mk2([4,4,8,6,4,4,4,6,4,6,4,4,4,6,4,4,4,6,4,6]),
  ab:[
   {n:'Esforço e Suor',t:'Você possui uma perícia física aumentada para d6 (já contabilizado na ficha).'},
   {n:'Ímpeto',t:'Você possui uma barra de ímpeto com três espaços. Sempre que falha em um teste, você preenche um espaço na barra.\nVocê pode apagar espaços preenchidos para:\n• 1 espaço: receber +d4 em um teste.\n• 3 espaços: aumentar um atributo em um passo até o fim da cena.'}
  ]})},
 {id:'t19',n:'Alan',sub:'',x:11,y:8,hp:10,max:10,c:'#2f7f7a',o:'',grp:'Ídolo de Pedra',s:P({cl:'executor',or:'Cientista',lv:2,at:[6,8,8],pd:[16,16],
  sk:mk2([4,6,4,6,6,6,4,4,4,4,4,4,4,8,4,6,4,4,4,6],{Aptidão:'Aptidão (Humanas)'}),
  ab:[
   {n:'Foco Mental',t:'Quando faz um teste mental, você pode gastar 2 PD para receber +1d4 no teste.'},
   {n:'Ímpeto',t:'Você possui uma barra de ímpeto com três espaços. Sempre que falha em um teste, você preenche um espaço na barra.\nVocê pode apagar espaços preenchidos para:\n• 1 espaço: receber +d4 em um teste.\n• 3 espaços: aumentar um atributo em um passo até o fim da cena.'}
  ]})},
 {id:'t20',n:'Raven',sub:'Ex-piloto militar',x:3,y:10,hp:28,max:28,c:'#d97706',o:'',grp:'A Noite do Krampus',s:P({cl:'executor',or:'Ex-piloto militar',lv:6,ag:29,at:[10,8,6],pd:[24,24],
  ds:'Ex-piloto militar marcada por uma missão de paz, Raven hoje atua na aviação civil e na Ordo Realitas.',
  sk:mkg([4,6,6,4,6,10,10,10,4,10,4,4,6,6,6,4,6,4,6,4],{Aptidão:'Aptidão (Tática)'}),
  ab:[
   {n:'Ímpeto (3 espaços)',t:'Sempre que falha em um teste, preenche 1 espaço na barra. Como ação livre, gasta: 1 espaço para +d4 em um teste; 3 espaços para aumentar um atributo em um passo até o fim da cena. Esvazia no fim da cena.'},
   {n:'Estoico',t:'Você recebe +d6 em testes de trauma e, na primeira vez em que faz um teste de trauma numa cena, recupera 9 PD.'},
   {n:'Para Bellum',t:'Você causa +2 pontos de dano com armas de fogo.'},
   {n:'Focado (Físico)',t:'Quando faz um teste de Físico, você pode gastar 4 PD para receber +d8 no teste.'}
  ],
  rl:[
   rel('HEITOR',3,'GRANDE AFEIÇÃO','É um dos poucos que não exige explicações sobre seu passado para confiar nela.'),
   rel('ANTÔNIO',2,'AMIZADE','Encontra nele um mentor discreto que sabe lidar com segredos pesados.'),
   rel('VAL',1,'RESPEITO','Reconhece a firmeza de quem decidiu curar em vez de ferir.'),
   rel('AMANDA',0,'NEUTRO','Acha a postura defensiva dela um pouco fechada demais para o campo.')
  ]})},
 {id:'t21',n:'Heitor',sub:'Ex-policial',x:5,y:10,hp:34,max:34,c:'#b91c1c',o:'',grp:'A Noite do Krampus',s:P({cl:'executor',or:'Ex-policial',lv:6,ag:31,at:[10,6,6],pd:[20,20],
  ds:'Ex-policial marcado por uma cicatriz no pescoço, Heitor protege a equipe na linha de frente e apoia nas investigações.',
  sk:mkg([4,10,4,4,6,6,6,6,6,4,4,4,6,6,6,4,6,4,6,4],{Aptidão:'Aptidão (Tática)'}),
  ab:[
   {n:'Ímpeto (5 espaços)',t:'Sempre que falha em um teste, preenche 1 espaço na barra. Como ação livre, gasta: 1 espaço para +d4 em um teste; 2 espaços para +d10 em um teste; 3 espaços para aumentar um atributo em um passo até o fim da cena. Esvazia no fim da cena.'},
   {n:'Incansável',t:'Uma vez por cena de conflito, você pode gastar 5 PD para fazer uma ação extra.'},
   {n:'Linha de Tiro',t:'Quando você faz um teste de ataque com armas de fogo, pode gastar 2+ PD para receber +d10 no teste.'},
   {n:'Marcial',t:'Quando faz um teste de ataque, você pode gastar 4 PD para receber +d8 no teste.'}
  ],
  rl:[
   rel('RAVEN',3,'GRANDE AFEIÇÃO','Confia nela de olhos fechados na linha de frente.'),
   rel('VAL',2,'AMIZADE','O sorriso discreto de Heitor aparece mais quando Val está por perto cuidando do time.'),
   rel('AMANDA',1,'RESPEITO','Nota que ela lê cenas como ninguém, mesmo sem abrir o jogo.'),
   rel('ANTÔNIO',0,'NEUTRO','Respeita a patente moral do veterano, mas prefere ação a palestras.')
  ]})},
 {id:'t22',n:'Amanda',sub:'Perita criminal',x:7,y:10,hp:26,max:26,c:'#2563eb',o:'',grp:'A Noite do Krampus',s:P({cl:'analista',or:'Perita criminal',lv:6,ag:25,at:[6,8,6],pd:[26,26],
  ds:'Perita criminal reservada, Amanda ingressou na Ordo Realitas após achar um vestígio inexplicável.',
  sk:mkg([4,4,6,4,4,4,4,6,6,6,6,4,10,6,10,6,6,6,4,6],{Aptidão:'Aptidão (Burocracia/Exatas)'}),
  ab:[
   {n:'Análise',t:'Gasta uma ação para receber 2 marcadores de análise (máx. 4). Após rolar os dados, gasta marcadores para mudar um dado em +1 ou -1 por marcador.'},
   {n:'Foco Mental',t:'Quando faz um teste mental (atributo Mente), pode gastar 4 PD para receber +d8 no teste.'},
   {n:'Olhar Infalível',t:'Quando faz um teste da ação Examinar, pode gastar 2 PD para rolar novamente um dos dados do teste.'},
   {n:'Observador',t:'Sempre que faz a ação Investigar, pode escolher duas perícias da lista do ponto de interesse. Ao escolher Examinar, recebe +d6 no teste.'}
  ],
  rl:[
   rel('VAL',3,'GRANDE AFEIÇÃO','A calma e a empatia de quem escolheu salvar vidas ajudam Amanda a baixar a guarda.'),
   rel('ANTÔNIO',2,'AMIZADE','Compartilham o rigor investigativo e a obsessão por fatos que desafiam o óbvio.'),
   rel('HEITOR',1,'RESPEITO','Desconfia de gente grande e armada, mas reconhece a disciplina dele em cena.'),
   rel('RAVEN',0,'NEUTRO','Ainda não sabe o que fazer com o jeito direto e imprevisível da ex-piloto.')
  ]})},
 {id:'t23',n:'Antônio',sub:'Pesquisador',x:9,y:10,hp:24,max:24,c:'#7c3aed',o:'',grp:'A Noite do Krampus',s:P({cl:'analista',or:'Pesquisador',lv:6,ag:60,at:[6,12,6],pd:[24,24],
  ds:'Sob a fachada de um pesquisador desacreditado, Antônio usa a universidade para estudar o Outro Lado em prol da Ordo Realitas.',
  sk:mkg([4,4,6,6,4,6,4,6,6,6,6,6,6,6,6,4,10,6,4,6],{Aptidão:'Aptidão (Burocracia/Humanas)'}),
  ab:[
   {n:'Análise',t:'Gasta uma ação para receber 2 marcadores de análise (máx. 4). Após rolar os dados, gasta marcadores para mudar um dado em +1 ou -1 por marcador.'},
   {n:'Amor pela Descoberta',t:'Quando examina um ponto de interesse e recebe uma informação nova, você recupera 1 PD.'},
   {n:'Obcecado por Detalhes',t:'Você recebe +1 em testes da ação Examinar e, quando faz um teste de Inspecionar, recebe um aumento de passo.'},
   {n:'Mentor',t:'Quando ajuda outro personagem, pode fazer um teste da perícia usada para ajudar contra DT 7. Se passar, o aliado pode substituir um dos dados rolados pela sua RA.'}
  ],
  rl:[
   rel('RAVEN',3,'GRANDE AFEIÇÃO','Vê nela uma força rara de quem carrega um peso silencioso, mas segue de pé.'),
   rel('AMANDA',2,'AMIZADE','Aprecia o ceticismo afiado dela como contrapeso saudável às suas próprias hipóteses.'),
   rel('VAL',1,'RESPEITO','Admira a coragem de romper com o passado familiar para reconstruir um propósito.'),
   rel('HEITOR',0,'NEUTRO','O ex-policial tolera o academicismo, mas não esconde certa impaciência com teorias.')
  ]})},
 {id:'t24',n:'Val',sub:'Médica',x:11,y:10,hp:18,max:18,c:'#059669',o:'',grp:'A Noite do Krampus',s:P({cl:'vigilante',or:'Médica',lv:6,ag:28,at:[6,10,6],pd:[32,32],
  ds:'Fruto de caçadores, Val sobreviveu a um encontro com o paranormal e decidiu cursar medicina para salvar vidas de ameaças sobrenaturais.',
  sk:mkg([4,4,4,4,4,10,4,10,6,4,10,6,6,4,10,6,6,6,4,6],{Aptidão:'Aptidão (Exatas)'}),
  ab:[
   {n:'Prontidão',t:'Uma vez por rodada, quando você ou outro ser em alcance curto faz um teste, pode gastar 2 PD para rolar novamente um dado cujo resultado não tenha sido 1.'},
   {n:'Sexto Sentido',t:'Uma vez por cena, pode gastar 3+ PD para fazer um teste de Intuição (DT 10). Se passar, recebe uma dica sobre a cena ou um d6 de bônus até o fim da cena.'},
   {n:'Socorrista',t:'Gasta uma ação e 2 PD para curar um aliado em alcance curto. Teste de Medicina (DT 10): cura PV igual à RA do teste (1× por alvo por cena).'},
   {n:'Curandeiro',t:'Sempre que você usa um efeito que cura PV ou PD, seu efeito cura +4 (ou +4 + d6).'}
  ],
  rl:[
   rel('AMANDA',3,'GRANDE AFEIÇÃO','Sente que, por trás da desconfiança, Amanda precisa de carinho e companhia.'),
   rel('HEITOR',2,'AMIZADE','Criou um vínculo de cuidado mútuo depois de cobrir as costas dele em situações críticas.'),
   rel('ANTÔNIO',1,'RESPEITO','Gosta da curiosidade genuína dele, mesmo quando ele se perde nos próprios cadernos.'),
   rel('RAVEN',0,'NEUTRO','Ainda observa de longe as cicatrizes emocionais que Raven esconde.')
  ]})}
 ];
 const IMG={t1:'cormac',t2:'rhiona',t3:'rowan',t4:'muirenn',t5:'cavan',t6:'malik',t7:'sira',t8:'sorcha',t9:'ravi',t10:'rafael',t11:'marlene',t12:'alan',t13:'bia',t14:'moacir',t15:'victor',t16:'kenia',t17:'eloisa',t18:'edgar',t19:'alan_o2',t20:'raven',t21:'heitor',t22:'amanda',t23:'antonio',t24:'val'};
 const BIOS=require('./bios');
 return T.map(t=>({...t,s:{...t.s,bio:BIOS[t.id]||''},img:'/img/'+IMG[t.id]+'.webp',on:false,z:1,lr:5,cb:true,pc:true,grp:t.grp||((+t.id.slice(1)>=9)?'Véu de Cinzas':'Contos da Vigília')}));
}
// Criaturas do livro (Missões 1 e 2). Estatísticas e textos conforme as páginas do playtest.
const sd=o=>{const a=Array(20).fill(4);for(const [n,v] of Object.entries(o))a[STD.indexOf(n)]=v;return mk(a)};
const CREATURES=[
 {key:'afogado',name:'Afogado',img:'/img/afogado.webp',z:1,hp:10,s:P({cl:'executor',or:'Criatura',at:[8,4,4],pd:[0,0],ds:'Uma forma rastejante coberta de lama e vegetação, de cuja boca e olhos verte água e lodo.',sk:sd({Atletismo:6,Luta:6}),
  ab:[{n:'Afogar',t:'O afogado agarra e empurra a vítima contra a água. Enquanto estiver agarrada, a vítima só pode tentar escapar (não pode fazer outras ações) e perde 6d6 PV no final de cada rodada. Só pode usar perto de um corpo d’água e, enquanto agarra, não pode fazer outras ações.'},{n:'Escapar',t:'Na fase de ataque corpo a corpo, a vítima faz um teste de Acrobacia ou Luta oposto ao teste de Luta do afogado, com redução de passo. Se vencer, se solta. Outros personagens podem gastar suas ações para salvar a vítima (mesmo teste, sem a redução de passo).'}],
  eq:[{n:'Garras',k:'c',dm:'RA+1',t:'Ataque corpo a corpo (d8 + d6).'},{n:'Afogar',k:'c',dm:'',t:'Ataque corpo a corpo (d8 + d6) para agarrar. Veja a habilidade Afogar.'}]})},
 {key:'aughisk',name:'Aughisk',img:'/img/aughisk.webp',z:2,hp:40,s:P({cl:'executor',or:'Criatura · Morte e Medo',at:[10,6,8],pd:[0,0],ds:'Cavalo descarnado com o torso de um homem fundido ao lombo. Sádico e violento.',sk:sd({Atletismo:10,Luta:10,Percepção:10}),
  ab:[{n:'Redução de dano 10',t:'Reduz em 10 todo dano recebido. Se o crânio do cavalo for destruído, o aughisk fica atordoado por 1 rodada e perde a redução de dano.'},
   {n:'Presença Aterradora',t:'No início da cena, todas as pessoas vendo o aughisk sofrem 2d6 pontos de dano emocional. Disciplina (DT 10) reduz à metade; NEX 35%+ evita.'},
   {n:'Tributo Mortal',t:'Se começar uma rodada com 20 ou menos PV, todos os afogados na ilhota gastam sua ação na fase geral caminhando até ele. Explodem em lodo preto, e o aughisk recupera 10 PV por afogado destruído.'},
   {n:'Investida Equina',t:'Na fase geral, avança na direção de um personagem. Este pode gastar sua ação para esquivar. Na fase corpo a corpo, teste de Atletismo (d10 + d10) oposto ao de Acrobacia dele (+d6 se tentou esquivar). Se vencer, causa RA+3 de dano de impacto e deixa o alvo atordoado por 1 rodada e caído.'},
   {n:'Enxurrada de Morte',t:'Gasta duas ações na fase geral (1ª: ergue os braços e a água borbulha; 2ª: conclui o ritual). Todos fazem teste de Acrobacia (DT 13): quem passa sofre d6 de dano; quem falha sofre 2d6 e fica caído. Quem gastar a ação procurando abrigo durante a 1ª ação recebe +d6 e, se passar, não sofre dano.'},
   {n:'Estratégia',t:'1ª rodada: ataque corpo a corpo no mais forte alcançável. 2ª: Investida Equina. 3ª: começa a Enxurrada da Morte. 4ª: termina o ritual. 5ª: reinicia o ciclo.'}],
  eq:[{n:'Espada',k:'c',dm:'RA+4',t:'Ataque corpo a corpo (d10 + d10).'},{n:'Coice',k:'c',dm:'RA+3',t:'Ataque corpo a corpo (d10 + d10).'}]})},
 {key:'cria',name:'Cria da Floresta',img:'/img/cria.webp',z:1,hp:10,s:P({cl:'executor',or:'Criatura',at:[6,4,4],pd:[0,0],ds:'Humanoides baixos e esguios, de pele pálida como o luar, garras longas e olhos grandes e luminosos.',sk:sd({Acrobacia:6,Atletismo:6,Luta:6,Percepção:6}),
  ab:[{n:'Derrubar',t:'Escolhe um alvo e faz um teste de Luta oposto contra ele. Se vencer, derruba o alvo (Caído). Várias crias no mesmo alvo: a primeira pode derrubar para facilitar o ataque das outras.'}],
  eq:[{n:'Garras',k:'c',dm:'RA+1',t:'Ataque corpo a corpo (d6 + d6).'}]})},
 {key:'ellen',name:'Ellén Trechend',img:'/img/ellen.webp',z:2,hp:1,s:P({cl:'executor',or:'Criatura · Perseguição',at:[12,6,6],pd:[0,0],ds:'Monstruosidade de três cabeças (olhos, presas e língua bifurcada com veneno).',sk:sd({}),
  ab:[{n:'Sem ficha de combate',t:'No livro, o Ellén Trechend aparece na Cena 4 como uma perseguição de 5 rodadas, sem PV definidos. No fim da 3ª rodada alcança quem tiver menos de 15 PA; no fim da 4ª, menos de 20 PA; no fim da 5ª, menos de 30 PA.'}],eq:[]})},
 {key:'krampus',name:'Krampus, o Carrasco',img:'/img/krampus.png',z:2,hp:60,s:P({cl:'executor',or:'Criatura · Conhecimento',at:[10,8,8],pd:[0,0],ds:'Figura encurvada coberta por manto escuro, chifres retorcidos, sinetas enferrujadas, olhos dourados e uma enorme bolsa nas costas. PV: 60 (Fase 1) | 50 (Fase 2) | 40 (Fase 3).',sk:sd({Intuição:10,Luta:10,Percepção:10}),
  ab:[
   {n:'Redução de Dano 20',t:'Reduz todos os tipos de dano, exceto Sangue e Perfuração (mundana ou paranormal) que NÃO seja causada por armas de fogo.'},
   {n:'Ações Medonhas',t:'Pode fazer duas ações por rodada (diferentes). Recebe bônus em testes conforme a fase: Fase 1 (+d4), Fase 2 (+d6), Fase 3 (+d8).'},
   {n:'Ferir os Olhos (DT 16)',t:'Causar 20 pontos de dano especificamente nos olhos deixa o Krampus cego por 1 rodada e impede Sentenciar e Punição (depois protege os olhos).'},
   {n:'Pela Chaminé',t:'Tamanho Médio, mas consegue se deslocar e se esconder em locais Minúsculos ou maiores.'},
   {n:'Presença Aterradora',t:'Todos vendo o Krampus sofrem 2d8 dano emocional de Conhecimento e recebem dado de pavor. Disciplina (DT 13) reduz à metade e evita o pavor.'},
   {n:'Sentenciar (Fase Geral)',t:'Teste oposto Disciplina vs Intuição (olhar nos olhos). Falha: expõe o pecado, sofre 2d8 dano emocional, dado de pavor e fica Indefeso contra o Krampus.'},
   {n:'Chicotear com Correntes (Distância)',t:'Ataque à distância (+d10) em alvo sentenciado: RA+3 impacto de Conhecimento + Acorrentar (Caído e Lento).'},
   {n:'Apanhar os Culpados / Prender na Bolsa',t:'Ataque corpo a corpo (+d10): RA+4 corte + Agarrar (dano de perfuração e emocional por turno). Pode prender na bolsa (Atordoado, Cego, 2d8 dano emocional/turno).'}
  ],
  eq:[
   {n:'Correntes (Distância)',k:'d',dm:'RA+3',t:'Alcance longo (+d10). Aplica Acorrentar (Caído e Lento).'},
   {n:'Varas (Corpo a corpo)',k:'c',dm:'RA+6',t:'Alcance curto (+d10). Dano de impacto de Conhecimento.'},
   {n:'Garras (Corpo a corpo)',k:'c',dm:'RA+4',t:'Alcance curto (+d10). Dano de corte de Conhecimento e agarra.'}
  ]})}
];
module.exports={presets,CORE,STD,mk,CREATURES};
