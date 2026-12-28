// Livro de Regras — Ordem Paranormal II (Playtest Gamma v1.0) e RPG Universus (1.9.4)
window.RULES_DATA = {
  ordem: [
    {
      cat: 'Regras Básicas, Testes & Modificadores (Gamma v1.0)',
      items: [
        { n: 'Testes Simples & DT Padrão', t: 'Role o dado do Atributo + o dado da Perícia e some os valores. A DT padrão no Playtest Gamma é 10 (Fácil: 7 | Médio: 10 | Difícil: 13 | Muito Difícil: 16 | Extraordinária: 20 | Lendária: 25 | Sobrenatural: 30).' },
        { n: 'Testes Estendidos (Curta / Média / Longa)', t: 'Sequência de testes (1 por ação). Sucesso soma a RA; falha marca 1 falha. Meta de Pontuação (MP) antes de 3 falhas: Curta (MP 20), Média (MP 35), Longa (MP 50). Em grupo/aberto, cada perícia só pode ser usada uma vez (incluindo ajuda).' },
        { n: 'Limites de Modificadores de Testes', t: '• Aumentos de Passos: máximo 2 aumentos (sem limite para reduções). Escala: d4 → d6 → d8 → d10 → d12 → d20.\n• Bônus Numéricos: máximo +2 (não afetam RA nem críticos; sem limite para penalidades).\n• Dados Bônus: máximo 2 dados bônus (role até 4 dados, descarte 1 e some no máximo 3).' },
        { n: 'Sucesso & Falha Crítica', t: 'Crítico: dois ou mais dados iguais com valor 6 ou mais (passa automaticamente; em ataques e testes estendidos soma as duas maiores rolagens). Falha crítica: todos os dados rolam 1 (1d8: 1 Vexame, 2 Contusão, 3 Desatenção, 4 Irritação, 5 Acidente -1d4 PV, 6 Frustração -1d4 PD, 7 Perda de item, 8 Nenhum).' },
        { n: 'Ajuda & Testes Opostos', t: 'Ajuda: gasta 1 ação usando perícia com d6 ou maior (d6/d8 dá +1 passo; d10/d12 dá +2 passos). Opostos: vence o maior resultado (empate: maior RA; se empatar de novo, rerrola o maior dado).' }
      ]
    },
    {
      cat: 'Condições (Playtest Gamma v1.0)',
      items: [
        { n: 'Agarrado / Atordoado / Caído', t: '• Agarrado: não pode se movimentar, -1 passo em ataques e só usa armas pequenas.\n• Atordoado: não pode fazer ações.\n• Caído: -1 passo em ataques corpo a corpo; ataques corpo a corpo contra você recebem +1 passo.' },
        { n: 'Cego / Ofuscado / Surdo', t: '• Cego: -2 passos em ataques, Acrobacia, Atletismo e Percepção.\n• Ofuscado: -1 passo em ataques e Percepção.\n• Surdo: -2 passos em Percepção.' },
        { n: 'Confuso (1d6) / Distraído / Dominado', t: '• Confuso (1d6): 1) parado; 2) ajuda inimigo/atrapalha aliado; 3) derruba objeto; 4) move-se aleatório; 5) ataca ser próximo; 6) termina.\n• Distraído: não age e -2 passos em Percepção (quebra com ação hostil ou gastando 1 ação para sacudir).\n• Dominado: ações ditadas pela fonte.' },
        { n: 'Enfraquecido / Debilitado / Alquebrado', t: '• Enfraquecido: -1 passo em um atributo (acumula para Debilitado).\n• Debilitado: -2 passos em um atributo.\n• Alquebrado: sempre que perde PD, perde +1 PD.' },
        { n: 'Fatigado / Exausto / Lento / Paralisado', t: '• Fatigado: Físico enfraquecido e -2 dados de fôlego (acumula para Exausto).\n• Exausto: Físico debilitado e 0 dados de fôlego (acumula para Inconsciente).\n• Lento: -2 passos em Acrobacia, Atletismo e Luta.\n• Paralisado: Indefeso e só ações puramente mentais.' },
        { n: 'Fustigado / Inconsciente / Indefeso / Moribundo', t: '• Fustigado: sofre 1d6 de dano no fim de cada rodada.\n• Inconsciente: Caído, Indefeso e não pode agir.\n• Indefeso: ataques contra o personagem recebem +d10.\n• Moribundo: faz teste de lesão no fim de cada rodada.' },
        { n: 'Influenciado / Invisível', t: '• Influenciado: disposição melhora em duas categorias contra a fonte.\n• Invisível: outros seres sofrem -2 passos em ataques e Percepção contra você.' }
      ]
    },
    {
      cat: 'Combate, Zonas, Manobras & Objetos',
      items: [
        { n: '3 Fases da Rodada & Zonas', t: '1. Fase Geral (ações não-ataque, mover entre zonas, habilidades, itens, mirar, fintar, defender-se).\n2. Fase de Ataques à Distância.\n3. Fase de Ataques Corpo a Corpo (inclui manobras).\nCombates ocorrem em 1 a 3 zonas (mesma zona = curto; outra zona = longo, +3 DT).' },
        { n: 'Manobras & Estatísticas de Objetos', t: 'Agarrar, Derrubar, Desarmar, Empurrar e Quebrar (oposto a Acrobacia/Luta). Objetos soltos:\n• Minúsculo: DT 10, RD 0 (5 res.), PV 2 (5 res.)\n• Pequeno: DT 10, RD 0 (5 res.), PV 10\n• Médio: DT 7, RD 5 (10 res.), PV 20\n• Grande: DT 7, RD 5 (10 res.), PV 50\n• Enorme (van/casebre): DT —/7, RD 5 (10 res.), PV 100\n• Colossal (ônibus/celeiro): DT —/7, RD 5 (10 res.), PV 200.' },
        { n: 'Lesões (0 PV) & Traumas (0 PD)', t: '• Teste de Lesão: Físico + Vigor (DT 7, +3 por teste anterior). Bônus por patamar: +0/+1/+2/+3. Falha: 1d20 (1–4 Morte Súbita; 5–10 Morte Lenta; 11–19 sequelas; 20+ Surto +1 PV).\n• Teste de Trauma: Emoção + Disciplina (DT 7, +3 por teste anterior). Falha: 1d20 (1–5 Colapso Total; 6–10 sequelas; 11–13 Onda de Medo; 14–15 Surto Psicótico; 16–17 Confusão; 18–19 Estupor Catatônico; 20+ Ânimo +1 PD).' },
        { n: 'Dado de Pavor (d6)', t: 'Anula dados do teste com resultado menor que ele (se anular todos, falha crítica). Resultado 1 encerra. 1 PD reduz 1 passo; 5 PD converte em dado bônus.' }
      ]
    },
    {
      cat: 'Investigação, Furtividade, Perseguição & Desafios',
      items: [
        { n: 'Sobrecarga Mental (Investigação)', t: 'Dano emocional por rodada investigando:\n• Normal (escritório/lab): 1ª–3ª ok, 4ª 1, 5ª+ 1d4.\n• Desagradável (beco/açougue): 1ª–2ª ok, 3ª 1, 4ª 1d4, 5ª+ 1d6.\n• Perturbador (esgoto/necrotério): 1ª ok, 2ª 1, 3ª 1d4, 4ª 1d6, 5ª+ 2d4.\n• Abominável (massacre/Membrana): 1ª 1d4, 2ª 1d6, 3ª 1d10, 4ª+ 2d4.' },
        { n: 'Furtividade & Tabela do Algoz (1d10)', t: 'Teste de Esconderijo mantém os dados separados. Ação Discreta: -1 passo. Ação Chamativa: descarta 1 dado. Fase do Algoz (1d10): 1) mestre escolhe 2 números; 2) chega perto (2d6 PD ou perde dados menos 1); 3–7) procura todos com passos/dados extras; 8–9) procura 1 alvo; 10) não procura.' },
        { n: 'Hackear Dispositivos (Técnico / Social)', t: '• Técnico: sequência crescente de 4 a 7 dados começando em d4 (pode subir passo até o valor de Mente; rerrolagens por Tecnologia: d6=1, d8=2, d10=3, d12=4).\n• Social: adivinhar senha com tentativas por Intuição (d4=1, d6=2, d8=3, d10=4, d12=5).' },
        { n: 'Perseguição & Riqueza', t: 'DTs: 7 Propício, 10 Comum, 13 Adverso, 16 Muito Adverso. Fôlego = metade do Vigor (em d6). Categorias de Riqueza (1 a 7): Pé-rapado, Humilde (inicial: 4 I, 2 II), Classe Média, Confortável, Abastado, Rico, Magnata.' }
      ]
    },
    {
      cat: 'Missão: A Noite do Krampus & Progressão',
      items: [
        { n: 'Krampus, o Carrasco (Conhecimento)', t: 'PV: 60 (Fase 1) | 50 (Fase 2) | 40 (Fase 3). RD 20 (ignora apenas Sangue e Perfuração que NÃO seja de arma de fogo).\n• Ações Medonhas: 2 ações diferentes/rodada (bônus F1 +d4, F2 +d6, F3 +d8).\n• Ferir os Olhos (DT 16, 20 dano): cega por 1 rodada e bloqueia Sentenciar.\n• Sentenciar: Disciplina vs Intuição (óculos escuros +2 passos; fechar olhos +1 passo).\n• Prender na Bolsa: Atordoado, Cego e 2d8 emocional/rodada (20 dano na bolsa DT 13 liberta).' },
        { n: 'Cenas, Evacuação & Opressão', t: '• Cancelem o Natal!: Teste estendido em grupo (DT 10/7, MP 50, 3 falhas) para evacuar civis da Praça Central antes da meia-noite.\n• Ciclo de Opressão: Sangue > Conhecimento > Energia > Morte > Sangue.\n• Fase 3 (3 marcadores de ódio): imune a dano até o grupo passar rodadas inteiras escondido.' },
        { n: 'Criação Rápida & Progressão (Nv 1 a 10)', t: '• Patamares: Iniciante (Nv 1–2, máx d6 perícia), Veterano (3–5, máx d8), Elite (6–8, máx d10), Lenda (9–10, máx d12).\n• Naturezas por nível: Física (+4 PV/+2 PD), Emocional (+2 PV/+4 PD), Equilibrada (+3 PV/+3 PD).\n• Relações: Afinidade (1 pt: +d6), Vínculo (2 pts: +d8 ou 2d4 PD), Devoção (3 pts: +d12, 2d8 PD ou ação extra).' }
      ]
    }
  ],
  universus: [
    {
      cat: 'Condições (Livro 1.9.4)',
      items: [
        { n: 'Abalado', t: 'Sofre -3d20 em testes. Se ficar abalado novamente, fica Apavorado. (Condição de medo).' },
        { n: 'Agarrado', t: 'Fica desprevenido e imóvel, sofre -4d20 em testes de ataque e só pode atacar com armas leves. Ataques à distância contra alvos agarrados têm 50% de chance de acertar o alvo errado. (Paralisia).' },
        { n: 'Alquebrado', t: 'O custo em PE e PM das habilidades e magias aumenta em +3. (Condição mental).' },
        { n: 'Alucinado', t: 'Precisa atacar qualquer ser adjacente, não diferenciando aliado de inimigo. (Condição mental).' },
        { n: 'Apavorado', t: 'Sofre -4d20 em testes contra a fonte do medo e deve fugir dela da maneira mais eficiente possível até perdê-la de vista ou sair de alcance médio. (Condição de medo).' },
        { n: 'Asfixiado', t: 'Não pode respirar. Prende o fôlego por rodadas iguais ao VIG (-1 a cada vez que sofre dano). Ao fim da última rodada, fica Morrendo.' },
        { n: 'Atordoado', t: 'Fica desprevenido e não pode fazer ações. (Condição mental).' },
        { n: 'Banho de Sangue', t: 'Sangramento mortal: sofre 5d8+10 de dano por turno até o fim da cena.' },
        { n: 'Bêbado / Bem Alimentado', t: 'Bêbado: -10 em testes de DES e ataques, e -5 em testes de resistência.\nBem Alimentado: +2 em todas as perícias (Muito Satisfeito: +3; Requintadamente Recheado: +5).' },
        { n: 'Caído', t: 'Sofre -4d20 em ataques corpo a corpo e deslocamento reduzido a 10 ft. Sofre -10 na Defesa corpo a corpo, mas recebe +10 na Defesa contra ataques à distância.' },
        { n: 'Cego', t: 'Fica desprevenido e lento, não faz testes de Percepção para observar e sofre -4d20 em perícias de DES ou FOR. Todos os alvos têm camuflagem total contra você. (Sentidos).' },
        { n: 'Coberto de Tinta', t: '1ª rodada: movimento reduzido à metade (ação de movimento limpa). Se durar mais de 1 rodada: -5 em testes físicos, 2d6 de dano de sanidade e exige ação completa para limpar.' },
        { n: 'Confuso', t: 'Role 1d6 no início do turno: 1) move-se em direção aleatória (1d8); 2–3) não age e balbucia; 4–5) ataca o ser mais próximo (ou a si mesmo); 6) a condição termina. (Mental).' },
        { n: 'Combustão / Em Chamas', t: 'Em Chamas: 1d10 de dano de fogo no início do turno (ação padrão apaga).\nCombustão: 3d10 de dano de fogo no início do turno (ação completa apaga ou 3 rodadas submerso em água).' },
        { n: 'Debilitado', t: 'Sofre -3d20 em testes de DES, FOR e VIG. Se ficar debilitado novamente, fica Inconsciente.' },
        { n: 'Desorientado / Desidratado', t: 'Desorientado: incapaz de usar reações.\nDesidratado (16h+ sem água): anda metade do deslocamento e anula efeitos de ações extras.' },
        { n: 'Desprevenido / Surpreendido', t: 'Desprevenido: -10 na Defesa e -3d20 em Reflexos/Acrobacia.\nSurpreendido: fica desprevenido e não pode fazer ações.' },
        { n: 'Eletrificado', t: 'Sofre 2d6 de dano elétrico (aumenta a cada turno) e causa o mesmo dano a todos os seres adjacentes (exceto o causador).' },
        { n: 'Encantado', t: 'Só pode realizar ações em prol do grupo de quem o encantou (curar, proteger ou atacar inimigos dele).' },
        { n: 'Enjoado / Enredado', t: 'Enjoado: só pode realizar uma ação padrão OU de movimento por rodada.\nEnredado: fica lento, vulnerável e sofre -3d20 em ataques.' },
        { n: 'Esmorecido / Frustrado', t: 'Frustrado: -3d20 em INT e CAR (acumula para Esmorecido).\nEsmorecido: -4d20 em INT e CAR/Presença. (Mental).' },
        { n: 'Exausto / Fatigado', t: 'Fatigado: fica Fraco e Vulnerável (acumula para Exausto).\nExausto: fica Debilitado, Lento e Vulnerável (acumula para Inconsciente).' },
        { n: 'Exposto / Fragilizado', t: 'Exposto: ataques contra você recebem +8 e causam dano adicional igual ao nível do atacante por rolagem.\nFragilizado: incapaz de receber RD de qualquer fonte.' },
        { n: 'Fascinado', t: 'Sofre -4d20 em Percepção e não pode agir além de observar o foco. Qualquer ação hostil anula. (Mental).' },
        { n: 'Fraco / Machucado', t: 'Fraco: -3d20 em DES, FOR e VIG (acumula para Debilitado).\nMachucado: estar abaixo da metade dos PV máximos.' },
        { n: 'Sangrando / Hemorragia', t: 'Sangrando: 1d8 PV no início do turno; teste de VIG (DT 30) estabiliza (2× seguidas vira Hemorragia).\nHemorragia: 2d8 PV por turno (4× seguidas vira Banho de Sangue).' },
        { n: 'Imóvel / Paralisado / Pasmo', t: 'Imóvel: deslocamento 0.\nParalisado: imóvel, indefeso e só realiza ações puramente mentais.\nPasmo: não pode fazer ações.' },
        { n: 'Inconsciente / Indefeso', t: 'Inconsciente: indefeso e não age (inclui reações).\nIndefeso: desprevenido, -10 na Defesa, falha em Reflexos e sujeito a golpe de misericórdia.' },
        { n: 'Lento / Ofuscado', t: 'Lento: deslocamento pela metade e não corre nem faz investida.\nOfuscado: -3d20 em ataques e Percepção.' },
        { n: 'Morrendo', t: 'Com 0 PV: fica inconsciente e morre se chegar a metade dos PV máximos negativos. No turno, teste de VIG (DT 10) ou sofre 1d12 de dano. Medicina (INT) estabiliza.' },
        { n: 'Petrificado / Podridão / Queimadura Fria', t: 'Petrificado: inconsciente com RD 20.\nPodridão Escarlate: 4d10 de dano por turno.\nQueimadura por Congelamento: 6d8 de dano por turno e Lento.' },
        { n: 'Submergido por Magma / Vulnerável', t: 'Submergido por Magma: 6d10+10 de dano por turno.\nVulnerável: -5 na Defesa (-10 se Surpreendido).' }
      ]
    },
    {
      cat: 'Regras Opcionais & Situações Especiais',
      items: [
        { n: 'Iniciativa e Ordem de Turno', t: 'Teste normal de DES (d20 + DES + bônus de iniciativa como Iniciativa Aprimorada, Fluida, etc.). Quem obtiver o maior resultado age primeiro na ordem de combate.' },
        { n: 'Combate Corpo-a-Corpo Aéreo', t: 'Apenas 1 ação para atacar corpo a corpo ou tentar se afastar (não permite magias ou habilidades à distância). A Defesa é substituída por um teste de Atletismo (FOR ou VIG) contra o ataque.' },
        { n: 'Combate à Distância Aéreo', t: 'Apenas 1 ação para atacar à distância, concentrar-se (retira penalidade no próximo turno) ou conjurar magia. Ataques à distância sofrem -15 pelo vento/gravidade. Defesa vira Acrobacia (DES) contra o ataque.' },
        { n: 'Combate Aquático', t: 'Personagens sem respiração aquática duram um número de rodadas igual ao dobro do VIG antes de começar a se afogar e testar Atletismo para não ficar inconsciente.' },
        { n: 'Hibridismo', t: 'Escolha 2 habilidades das raças escolhidas, os atributos de uma delas e as desvantagens das duas raças com metade do efeito (ex.: -10 vira -5).' },
        { n: 'Ferimentos Debilitantes', t: '• Cabeça: Cego e Surdo permanente + -5D em todos os testes.\n• Peito: sem PE, sem RD e falha automática em VIG.\n• Braços: sem atacar, defender, usar PM ou magias e falha em FOR.\n• Virilha: Atordoado por 50 rodadas.\n• Pernas: sem movimento, sem esquiva e falha em DES.' },
        { n: 'Afinidade de Grupo & Moeda de Segunda Chance', t: 'Afinidade (Níveis 1 a 3) libera bônus com aliados na cena, mas a morte de um aliado vinculado causa 3d10 / 5d10 / 8d10 de dano de sanidade. Moeda de Segunda Chance permite voltar da morte sujeito às consequências do mestre.' },
        { n: 'Ações de Descanso (Até 2 por cena)', t: '• Alimentar-se: Prato Favorito (+2 SAN/INT no relaxar), Nutritivo (sobe categoria de cura de PV) ou Energético (sobe categoria de PE).\n• Dormir: recupera PV e PE igual ao nível (Precária ×0,5 | Normal ×1 | Confortável ×2 | Luxuosa ×3).\n• Relaxar: recupera SAN e PM como dormir (+2 SAN/PM por aliado relaxando junto).\n• Exercitar-se / Ler: +2d6 em um teste físico (FOR/DES/VIG) ou mental/social (INT/CAR) até o fim do dia.\n• Manutenção: restaura todos os PV de um item quebrado.' },
        { n: 'Cyberpsicose & PAs', t: 'Todo personagem começa com 25 PAs e ganha +1 PA por nível. Ao instalar modificações corporais, role 1d100 (1ª mod: 10+ seguro; 2ª mod: 20+ seguro, etc.) para evitar fases de Cyberpsicose (Fase 3 = perda do personagem).' }
      ]
    },
    {
      cat: 'Tipos de Dano & Regras Gerais',
      items: [
        { n: 'Tipos de Dano', t: 'Físicos: Corte, Perfuração, Impacto, Balístico.\nElementais/Energia: Fogo, Frio, Eletricidade, Ácido, Som, Energia.\nMísticos/Paranormais: Luz, Trevas, Mágico, Veneno, Sangue, Morte, Conhecimento.\nEspeciais: Verdadeiro (ignora reduções) e Mental (atinge Sanidade em vez de PV).' },
        { n: 'Danos Misturados', t: 'Habilidades e armas podem combinar tipos de dano (ex.: corte + elétrico). Apenas dano Mental e dano Verdadeiro nunca podem ser misturados com outros tipos.' },
        { n: 'Capacidade de Carga & DT de Magia', t: 'Espaços de inventário padrão: 5 + FOR. A DT padrão de magias é: 10 + MAG + Arcanismo + metade do nível.' }
      ]
    }
  ]
};
