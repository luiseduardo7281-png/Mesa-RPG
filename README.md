# Mesa de RPG – servidor próprio

## Levar a mesa e as fichas para outro link (backup)
Os dados ficam no servidor onde o site está hospedado. Um link novo (outro serviço ou outra conta) começa vazio. Para levar tudo:
- **Mesa inteira (mestre):** painel da biblioteca → "Backup da mesa" → **⬇ Exportar mesa** baixa um arquivo `.json` (fichas, mapa, pastas, documentos, histórico).
  No outro link, entre como mestre na mesma mesa (mesmo sistema) → **⬆ Importar mesa**. Isso substitui o conteúdo da mesa.
- **Uma ficha só (mestre ou dono):** selecione o token → **⬇ Salvar ficha** / **⬆ Carregar ficha**. Serve para o jogador guardar a própria ficha e restaurar em qualquer link.
- **Sem perder nada no mesmo link:** use hospedagem com disco persistente (no Render, um *Disk*) e aponte `DATA_DIR` para ele. No plano gratuito o disco é apagado quando o serviço reinicia: exporte a mesa ao fim de cada sessão.

## Dois sistemas, duas mesas
Ao entrar no site a pessoa escolhe o sistema: **Ordem Paranormal 2** ou **RPG Universus**.
Cada sistema tem a sua própria mesa (mapa, personagens, névoa, documentos e histórico de rolagens),
salva em arquivos separados (`state.json` e `state-universus.json`, pastas `docs` e `docs-universus`).
A senha do mestre (`GM_PASSWORD`) é a mesma para os dois.

- **Ordem Paranormal 2:** tudo como descrito abaixo. Jogadores não conseguem remover habilidades da ficha (só o mestre).
- **RPG Universus:** mapa, tokens, névoa, documentos e ficha própria (informações base, atributos FOR/DES/VIG/INT/CAR/MAG,
  34 perícias, habilidades por grupo, inventário com armas, Mods., magias e história). Personagem pronto: Kira.
  Rolagem básica de d20: botão "Rolar" em atributos e perícias (d20 + atributo + pontos da perícia); dá para rolar 1 a 6 d20 e somar um bônus.
  As regras completas do sistema ainda não foram implementadas.
  O token da Kira é uma imagem provisória: troque pelo botão "Imagem do token…".

# Ordem Paranormal II – playtest
Todas as fichas começam no **nível 1** e a perícia **Bruxaria** foi removida.

Mesa virtual com mapa, tokens, fichas completas e rolagens no servidor.

## Rodar no seu computador
1. Instale o Node.js 18+ (nodejs.org)
2. Na pasta do projeto: `npm install`
3. `GM_PASSWORD=suasenha npm start`  (Windows PowerShell: `$env:GM_PASSWORD="suasenha"; npm start`)
4. Abra http://localhost:3000 — o mestre entra com nome + senha; jogadores só com o nome.

## Publicar na internet (Render)
1. Envie estes arquivos para um repositório no GitHub (sem a pasta node_modules).
2. Render → New → Web Service → conecte o repositório.
3. Build Command: `npm install` · Start Command: `npm start`
4. Em Environment, crie `GM_PASSWORD` com a senha do mestre.
5. Compartilhe o endereço `https://...onrender.com` com os jogadores.

Plano gratuito: o serviço dorme após 15 min sem uso (acordar leva ~1 min) e o disco é apagado,
então tokens, fichas e mapa se perdem. Para salvar de verdade, use plano pago com disco
persistente e defina `DATA_DIR` para a pasta do disco.

## Como usar
- Duplo clique num token (ou "Abrir ficha completa") abre a ficha. Arraste para mover.
- O mestre atribui cada token a um jogador (campo "Jogador" = nome com que ele entrou).
  Jogador só move/edita/rola os tokens atribuídos a ele.
- Os 14 personagens prontos já vêm carregados (Cormac, Rhiona, Rowan, Muirenn, Cavan, Malik, Sira, Sorcha em Contos da Vigília; Ravi, Rafael, Marlene, Alan, Beatriz e Moacir em Véu de Cinzas).
  "Restaurar personagens" (mestre) volta tudo ao original.

## Como saber se está na versão nova
No topo do site aparece "Conectado como MESTRE · versão AAAA-MM-DD.N" (ou "jogador"). Se não aparecer, o servidor ainda está rodando arquivos antigos: envie TODOS os arquivos deste zip para o repositório e faça um novo deploy.
As opções de mestre (relações, pastas, backup, mapa...) só aparecem para quem entra com a senha de mestre (GM_PASSWORD).

## Relações (Ordem 2)
Na ficha → aba "História e Relações": o **mestre** pode adicionar ("+ Relação"), trocar o nome de qualquer relação e remover (✕).
Jogadores continuam podendo mexer nas bolinhas, no tipo e na descrição, mas não criam, renomeiam nem removem relações (o servidor também bloqueia).

## Pastas de personagens (Ordem 2)
Na biblioteca do mestre os personagens ficam em pastas: **Contos da Vigília** (as fichas antigas) e **Véu de Cinzas** (as novas, começando pelo Ravi).
Clique no nome da pasta para recolher/abrir. Para mover um personagem: selecione o token → campo "Pasta" → escolha outra ou "+ Nova pasta…".
As próximas fichas novas entram na pasta Véu de Cinzas.

## Criaturas e NPCs
Mestre: "Remover" no painel do token, 🗑 na barra rápida (celular), tecla Delete, ou "Remover todas as criaturas" na biblioteca.
Jogadores nunca recebem a ficha de criaturas/NPCs (o servidor não envia) e veem só a barra de vida, sem números.

## Documentos
Aba/painel "Documentos". Mestre: "+ Enviar arquivo" (PDF, PNG, JPG, WEBP ou GIF, até 2,5 MB) ou "+ Nota de texto".
Cada documento começa oculto: "Liberar" mostra aos jogadores, "Mostrar a todos" abre na tela de todo mundo agora.
Os arquivos ficam na pasta `data/docs` (no Render gratuito somem quando o serviço reinicia).

## Celular
Em telas estreitas aparece uma barra de abas (Mapa, Token, Combate, Rolagens, Docs e, para o mestre, Mestre).
No mapa: um dedo arrasta o token ou move o mapa (se tocar no vazio), dois dedos fazem zoom (pinça); botões ＋ － ⤢ no canto.
Ao tocar num token, uma barra rápida mostra PV, −1/+1 e "Ficha". A ficha abre em tela cheia.

## Tamanhos de grid, auto-detecção de imagem e colocar coisas no mapa (mestre)
- **Tamanhos prontos:** no painel do mestre, escolha entre **Pequeno (16×10)**, **Médio (22×14)**, **Grande (32×20)**, **Enorme (44×28)** ou defina colunas e linhas personalizadas.
- **Auto-ajuste ao enviar mapa:** ao clicar em **Mapa…** e escolher uma imagem, a plataforma analisa automaticamente as linhas do grid desenhado na imagem (por autocorrelação de gradientes) e ajusta as colunas, linhas e proporção do mapa para alinhar os quadrados perfeitamente.
- **Colocar no mapa:** escolha um personagem ou uma criatura do livro (Afogado, Aughisk, Cria da Floresta, Ellén Trechend) e clique no mapa. Criaturas podem ser colocadas várias vezes. "Retirar" tira do mapa (personagens mantêm a ficha). Tamanho do token: 1×1 ou 2×2.

## Fichas liberadas
Por padrão, qualquer jogador edita a ficha de qualquer personagem (opção do mestre, desmarcável).
O jogador também pode "Assumir este personagem" para ficar com o dele. Criaturas/NPCs só o mestre edita.

## Iluminação, névoa de guerra e neblina atmosférica
Mestre: "Névoa ligada". Cada token com luz (padrão: personagens 5 quadrados) ilumina ao redor; paredes
(ferramenta "Parede") bloqueiam a visão. O que já foi visto fica escurecido; criaturas fora da luz ficam
invisíveis para os jogadores. Ferramentas: Revelar, Esconder, Parede, Apagar parede.
- **Neblina atmosférica:** efeito visual animado de névoa deslizando sobre o mapa para clima de terror/suspense, sincronizado para todos os jogadores.

## Tokens com imagem
- Selecione o token → "Imagem do token…" (ou "Imagem…" no canto da ficha). Vale para o mestre e para o jogador dono do token.
- A imagem é recortada em círculo (256 px) e sincronizada para todos. Cada personagem mostra um selo da classe: E (Executor), A (Analista), V (Vigilante).

## Combate por fases (como no livro)
O livro NÃO usa iniciativa: cada rodada tem 3 fases (geral → ataques à distância → ataques corpo a corpo) e você age na fase da ação que escolher. Ações da mesma fase são simultâneas.
- Mestre: "Iniciar combate", "Próxima fase ▶", "Encerrar". Cada token pode ficar fora do combate e ser marcado como NPC (age por último).
- Jogador/mestre escolhem a fase de cada token e marcam "✓ agiu". "Sem ação" = perde a rodada.
- Ordem dentro da fase (opção do mestre): "Executor → Analista → Vigilante" (regra da casa, padrão) ou "livro" (sem ordem fixa, ordem da mesa).

## Regras implementadas (do livro)
- Teste: dado da perícia + dado do atributo vs DT (padrão 7). Soma no máximo 3 dados.
- Crítico: dois dados iguais com valor ≥ 6 passam sozinhos. Falha crítica: todos os dados = 1.
- Ataque: Físico + Luta (corpo a corpo) ou Pontaria (distância). Dano = RA + modificador da arma
  (crítico soma os dois maiores dados em vez de só a RA).
- Executor: falha preenche o Ímpeto; gasto de 1 (+d4), 3 (passo em atributo) e 3 (ação extra).
- Analista: marcadores de Análise; −/+ nos dados do resultado gasta 1 marcador por ajuste.
- Vigilante: ↻ nos dados do resultado gasta 2 PD e rerrola o dado (que não seja 1).
- Dado de pavor opcional, pontos de armadura (1 ponto = −10 de dano, controle manual).

## Ainda manual / não automatizado
Fases de combate, iniciativa, manobras, dano em PV (aplique com os botões de PV), traumas,
investigação, a história completa dos personagens (campo "História", cole o texto).
