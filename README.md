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

- **Ordem Paranormal 2:** tudo como descrito abaixo. Jogadores não conseguem remover habilidades da ficha (só o mestre). Conta ainda com **Música de Fundo (YouTube/Spotify)** e **Efeitos Sonoros (SFX)** sincronizados para toda a mesa.
- **RPG Universus:** mapa, tokens, névoa, documentos, pasta **Heróis do Acaso** com todas as fichas (Kira, Esme Ralda, Ayo, Cicatriz, Esme, Nully e Ralda), além de **Efeitos Especiais Visuais no mapa** (Laser, Bafo de Chamas, Corte, Explosão, Raio, Onda de Energia, Gelo e Impacto).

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
