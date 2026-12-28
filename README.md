# HSF Creator AI — estúdio audiovisual privado

Aplicação full-stack para um único proprietário criar filmes, séries e documentários: desenvolvimento narrativo com contexto de continuidade, fichas permanentes de personagens, pesquisa histórica com fontes rastreáveis, geração de imagem/vídeo/voz/efeitos por APIs reais, biblioteca privada e montagem de takes em MP4 com FFmpeg.

> **Importante:** o repositório contém integrações reais. Geração de mídia e armazenamento exigem credenciais pagas do proprietário. O app não simula resultados: se uma chave estiver ausente, a ação falha com mensagem explícita. Não há cadastro público nem multi-tenant aberto.

## Stack
- Next.js 15 / React 19 / TypeScript
- PostgreSQL + Prisma
- OpenAI: copiloto de roteiro e concept art
- fal.ai: Kling 4.5 (padrão, takes até 45s com áudio nativo), Veo 3.1 e Kling O3
- ElevenLabs: TTS multilíngue e efeitos sonoros
- Tavily: pesquisa web histórica e captura de fontes
- S3 compatível privado: assets e arquivos
- Redis + BullMQ + FFmpeg: fila de pós-produção e concatenação MP4

## O que já está implementado
- Sessão privada por cookie HTTP-only e senha bcrypt; sem rota de registro público.
- Bootstrap de proprietário limitado a banco vazio, token único e senha forte.
- CRUD de produções, chat com contexto da bíblia/continuidade, personagens e aparências aprováveis.
- Geração real via API de vídeo, imagem, voz e efeitos; download e gravação em storage privado.
- Pesquisa histórica via Tavily; cada resultado é salvo como `UNVERIFIED` até revisão humana.
- Cenas ordenadas e cálculo da duração estimada; biblioteca de assets.
- Montagem de takes MP4 selecionados em arquivo final por FFmpeg, em worker separado.
- Isolamento de propriedade nas rotas consultadas; chaves permanecem no servidor.

## Limites técnicos explícitos
- Modelos de vídeo geram takes curtos, não um longa inteiro em uma única chamada. Um longa é construído por muitas cenas/takes, com revisão e montagem. Kling 4.5 aceita até 45s no endpoint integrado; Veo 3.1 gera clipes curtos e dispõe de extensão própria. Limites, disponibilidade e preço podem mudar por conta/região.
- A montagem implementada concatena takes compatíveis sem recodificação. Não é ainda uma DAW/editor NLE completo: edição visual de waveform, transições sofisticadas, correção de cor, mixagem multipista com automação e render de legendas estilizadas ainda exigem implementação adicional.
- O sistema de pesquisa salva resultados e URLs, mas classificação de fato vs. dramatização requer revisão humana; não apresenta fonte como confirmada automaticamente.
- A ficha de personagem guarda atributos e aparências aprovadas; a consistência visual final depende de fornecer imagens de referência aos endpoints que as aceitam e de validar cada geração.
- Não foram executados testes de integração contra serviços externos porque dependem de chaves e contas do proprietário.

## Requisitos
- Node.js 20.11+
- PostgreSQL 15+
- Redis 7+
- FFmpeg instalado no host do worker
- Bucket S3/R2/MinIO privado
- Chaves OpenAI, fal.ai, ElevenLabs e Tavily

## Instalação local
```bash
cp .env.example .env
# Preencha todas as credenciais; AUTH_SECRET e BOOTSTRAP_TOKEN devem ser aleatórios e fortes.
docker compose up -d postgres redis
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Em outro terminal, execute o worker:
```bash
npm run worker
```

## Criar a conta privada (uma única vez)
Use o token configurado em `BOOTSTRAP_TOKEN`:
```bash
curl -X POST http://localhost:3000/api/auth/bootstrap \
 -H 'Content-Type: application/json' \
 -H 'x-bootstrap-token: SEU_TOKEN' \
 -d '{"email":"voce@exemplo.com","password":"uma-senha-com-14-caracteres-ou-mais"}'
```
Após criar a conta, remova `BOOTSTRAP_TOKEN` do ambiente e reinicie o app. O bootstrap também se bloqueia quando já existe qualquer usuário.

## Modelos de vídeo e estratégia para longas
- **Kling 4.5** é o padrão: endpoint com takes de até 45 segundos, resolução 1080p e áudio nativo.
- **Veo 3.1** é alternativa para cenas cinematográficas com áudio e extensão; os takes gerados continuam sendo encadeados na montagem.
- **Kling O3** é alternativa para direção por referência e áudio nativo.

A produção de um longa deve ser planejada em sequência: roteiro → cenas → storyboard/referências aprovadas → takes → revisão → diálogo/foley/trilha → montagem → exportação. Isso preserva controle de continuidade e evita alegar que uma única chamada produz um filme longo.

## Segurança e operação
- Nunca commite `.env`, tokens, senhas ou chaves.
- Configure o bucket como privado e use permissões mínimas.
- Faça backup periódico do PostgreSQL e do bucket.
- Limite acesso de rede ao app/Redis/Postgres; TLS em produção.
- Mantenha moderação e consentimento para qualquer voz/rosto de pessoa real; use somente material autorizado.

## Verificação
```bash
npm run typecheck
npm test
npm run build
```

O CI executa typecheck e testes. Um build/teste local só pode ser declarado aprovado depois de executado no ambiente com dependências instaladas.
