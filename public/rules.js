// Livro de Regras — Resumo Consultivo para Ordem Paranormal II (Playtest Beta 1.2) e RPG Universus (1.9.4)
window.RULES_DATA = {
  ordem: [
    {
      cat: 'Regras Básicas & Testes',
      items: [
        { n: 'Mecânica de Testes', t: 'Role dois dados (Atributo + Perícia) e some os resultados. A DT padrão é 7. Você pode somar no máximo 3 dados por teste (mesmo rolando 4, descarte o menor).' },
        { n: 'Rolagem Alta (RA) e Rolagem Baixa (RB)', t: 'RA é o maior valor individual rolado nos dados do teste; RB é o menor valor individual rolado (independente do tipo do dado). Usados para dano (ex.: RA+3), pontos de avanço e efeitos.' },
        { n: 'Sucesso Crítico', t: 'Dois ou mais dados com o mesmo resultado igual ou maior que 6. Passa automaticamente na DT e soma as duas maiores rolagens (top 2) no dano ou pontuação.' },
        { n: 'Falha Crítica', t: 'Todos os dados rolam 1. Falha automaticamente e sofre uma penalidade adicional (role 1d8 na tabela de Falhas Críticas: 1 Vexame, 2 Machucado -1 passo Físico, 3 Desatenção -1 passo Mente, 4 Irritação -1 passo Emoção, 5 Acidente -1d4 PV, 6 Frustração -1d4 PD, 7 Perda de item, 8 Nenhum efeito).' },
        { n: 'Passos de Dados', t: 'A escala de dados é d4 → d6 → d8 → d10 → d12 (e d20 apenas por efeitos paranormais). Aumentar/diminuir um passo move o dado nessa escala (mínimo d4).' },
        { n: 'Testes Opostos e Ajuda', t: 'Opostos: ambos rolam e vence o maior (empate repete). Ajuda: gasta 1 ação usando perícia com d6 ou maior (d6/d8 dá +1 passo ao aliado; d10/d12 dá +2 passos).' }
      ]
    },
    {
      cat: 'Combate por Fases & Ações',
      items: [
        { n: '3 Fases da Rodada (Sem Iniciativa)', t: '1. Fase Geral (qualquer ação que não seja ataque: mover entre zonas, habilidades, itens, mirar, fintar, defender-se).\n2. Fase de Ataques à Distância.\n3. Fase de Ataques Corpo a Corpo (inclui manobras).\nCada personagem age em apenas uma fase por rodada; ações na mesma fase são simultâneas.' },
        { n: 'Ações de Fase Geral', t: '• Atrapalhar: perícia vs Percepção (alcance curto) → alvo sofre -1 passo na rodada.\n• Defender-se: Acrobacia ou Luta +d6 oposto ao ataque escolhido antes da rolagem.\n• Fintar: Enganação vs Intuição → +2 passos no próximo ataque contra o alvo.\n• Mirar: +d6 em ataques à distância na próxima rodada.\n• Preparar: define gatilho + ação como reação.\n• Erguer-se / Sacar ou Guardar: gasta ação (ou livre sofrendo -1 passo na rodada).' },
        { n: 'Manobras de Combate (Corpo a Corpo)', t: 'Teste de ataque oposto a Acrobacia ou Luta:\n• Agarrar: requer mão livre; alvo fica imóvel, -1 passo em ataques e só usa armas leves; ataque à distância contra envolvidos tem 50% de chance de acertar o alvo errado.\n• Derrubar: deixa Caído (vencer por 5+ causa RB de dano de impacto).\n• Desarmar: derruba item (vencer por 5+ pega ou arremessa).\n• Empurrar: afasta alguns metros (vencer por 5+ impõe -1 passo no próximo teste).\n• Quebrar: causa dano do ataque ao objeto.' },
        { n: 'Movimentação e Zonas', t: 'Mover-se dentro da mesma zona é livre. Mover-se para outra zona custa 1 ação. Ataques corpo a corpo exigem estar na mesma zona; alvos em outras zonas estão em alcance longo (+3 na DT).' }
      ]
    },
    {
      cat: 'Situações Específicas & Condições',
      items: [
        { n: 'Atordoado', t: 'Consciente, mas incapaz de agir (pode fazer ações livres/instintivas como jogar-se no chão, a critério do mestre).' },
        { n: 'Caído', t: 'Sofre -1 passo em testes físicos. Ataques corpo a corpo contra alvo caído recebem +1 passo; ataques à distância sofrem +3 na DT.' },
        { n: 'Cobertura (Leve / Total)', t: 'Leve (ex.: árvore): +3 na DT para ser atingido (DT 10 curto / 13 longo). Total (ex.: sala fechada): não pode ser atacado.' },
        { n: 'Ocultação (Leve / Total)', t: 'Leve (neblina, folhagem): atacantes sofrem -1 passo. Total (escuridão total): atacantes sofrem -2 passos.' },
        { n: 'Imóvel & Inconsciente', t: 'Imóvel: incapaz de se movimentar na mesma zona ou entre zonas. Inconsciente: desacordado e incapaz de agir.' },
        { n: 'Sobrecarregado', t: 'Precisa gastar uma ação para se mover na mesma zona e não consegue se mover entre zonas.' },
        { n: 'Vantagem Tática & RD', t: 'Vantagem Tática (posição elevada, alvo caído, flanco): fornece +1 passo no teste de ataque. Redução de Dano (RD): subtrai diretamente do dano sofrido.' }
      ]
    },
    {
      cat: 'Lesões, Traumas, Pavor & Relações',
      items: [
        { n: 'Teste de Lesão (0 PV) & Moribundo', t: 'Ao chegar a 0 PV (ou sofrer dano com 0 PV), teste Físico + Vigor (DT 7, +3 por teste anterior na cena):\n• Sucesso crítico: recupera 1 PV e acorda.\n• Sucesso: fica Inconsciente e Moribundo (novo teste no fim de cada rodada).\n• Falha: rola 1d20 na tabela de Lesões (1–4 Morte Súbita; 5–9 Morte Lenta; 10–18 sequelas permanentes; 19 Contusão; 20+ Surto de Adrenalina +1 PV) e sai de moribundo.\n• Falha crítica: morte imediata.' },
        { n: 'Primeiros Socorros', t: 'Mente + Medicina (DT 7, +3 por uso anterior no alvo na cena). Salva personagem moribundo e recupera 1 PV. Exige maleta de medicamentos (sem maleta ou em si mesmo: -2 passos).' },
        { n: 'Teste de Trauma (0 PD)', t: 'Ao chegar a 0 PD (ou sofrer dano emocional com 0 PD), teste Emoção + Disciplina (DT 7, +3 por teste anterior na cena). Falha: rola 1d20 na tabela de Traumas (1–4 Colapso Total; 5–14 sequelas mentais até cura; 15–17 Pânico / ganha dado de pavor; 18–19 Estupor Catatônico; 20+ Injeção de Ânimo +1 PD).' },
        { n: 'Dado de Pavor (d6)', t: 'Rolado junto em todo teste e anula quaisquer dados do teste com resultado menor que ele (se anular todos, é falha crítica). Resultado 1 no dado de pavor encerra o efeito. Pode gastar 1 PD para reduzir 1 passo do pavor ou 5 PD para convertê-lo em dado bônus.' },
        { n: 'Pontos de Armadura', t: 'Quando sofrer dano, pode gastar 1 ponto de armadura (máximo 1 por ataque) como ação livre para reduzir o dano em 10.' },
        { n: 'Invocar Relações (1× por missão)', t: '• Grau 1 (Afinidade): +d6 em teste ligado à pessoa ou +d6 ao ajudá-la.\n• Grau 2 (Vínculo): +d8 no teste/ajuda ou gasta 1 ação para fazê-la recuperar 2d4 PD.\n• Grau 3 (Devoção): +d12 no teste/ajuda, recupera 2d6 PD, ou faz 1 ação extra no turno se a pessoa estiver em perigo.' }
      ]
    },
    {
      cat: 'Regras Opcionais & Cenas Especiais',
      items: [
        { n: 'Ordem na Fase (Regra da Casa vs Livro)', t: 'No livro, as ações na mesma fase seguem o sentido horário a partir da esquerda do mestre (NPCs por último). Regra opcional da casa (disponível no painel Combate): Executores → Analistas → Vigilantes → NPCs.' },
        { n: 'Perseguições & Fôlego', t: 'Acumule Pontos de Avanço (PA) com Atletismo (DT 10: soma RA se passar, RB se falhar). Você começa com dados de fôlego (d6) = metade do Vigor. Esforço Extra dá +1 passo, mas custa 1d4 PV (cumulativo +1d4 por uso).' },
        { n: 'Furtividade (Dados de Esconderijo)', t: 'Role Furtividade no início da cena e mantenha os dados separados como dados de esconderijo. Enquanto tiver pelo menos 1 dado, está oculto; se perder todos, é encontrado e sofre 1d6 de dano por rodada.' },
        { n: 'Dano Não Letal', t: 'Pode tornar um ataque letal em não letal (ou vice-versa) sofrendo -2 passos no ataque. Se cair a 0 PV por soma de dano letal e não letal, recebe +d6 no teste de lesão.' }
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
