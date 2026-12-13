# Prumo API — Parte 01

API REST do marketplace Prumo, desenvolvida com **Node.js 22, Express, Sequelize e PostgreSQL (Neon)**. Preparada para publicação independente na Vercel.

## Entidades e relacionamentos

O banco possui nove entidades relacionadas:

- `usuario` 1:N `publicacao`
- `publicacao` 1:N `conversa` e `publicacao` 1:N `proposta`
- `conversa` 1:N `mensagem`
- `proposta` 1:1 `contrato`
- `contrato` 1:N `pagamento` e `contrato` 1:N `avaliacao`
- `usuario` 1:N `notificacao`

As chaves estrangeiras, restrições e índices estão em `sql/schema.sql`. O projeto não executa sincronização destrutiva automática na inicialização.

## Requisitos

- Node.js 22.x
- npm
- Banco PostgreSQL no Neon

## Executar localmente (Windows PowerShell)

1. Abra o terminal dentro desta pasta.
2. Instale as dependências:

   ```powershell
   npm ci
   ```

3. Crie o arquivo de ambiente:

   ```powershell
   Copy-Item .env.example .env
   ```

4. No painel do Neon, copie a **connection string pooled** do banco e substitua o valor de `DATABASE_URL` no `.env`. Mantenha `sslmode=require`.
5. Gere um segredo JWT aleatório com pelo menos 32 caracteres e coloque em `JWT_SECRET`.
6. Execute a criação/atualização idempotente das tabelas:

   ```powershell
   npm run db:sync
   ```

7. Inicie a API:

   ```powershell
   npm run dev
   ```

A API local ficará em `http://localhost:3000`. Verifique `http://localhost:3000/health`.

## Variáveis de ambiente

| Variável | Obrigatória | Uso |
|---|---:|---|
| `DATABASE_URL` | Sim | Connection string pooled do Neon |
| `JWT_SECRET` | Sim | Segredo de assinatura dos tokens (mínimo 24 caracteres) |
| `JWT_EXPIRES_IN` | Não | Validade do token; padrão `7d` |
| `CORS_ORIGIN` | Sim em produção | URL completa do frontend; múltiplas origens separadas por vírgula |
| `NODE_ENV` | Recomendada | `production` na Vercel |
| `PORT` | Não | Porta local; padrão `3000` |
| `DB_LOGGING` | Não | `true` para habilitar logs SQL |

**Nunca envie o arquivo `.env` ao GitHub.** O `.gitignore` já o exclui.

## Publicação na Vercel

1. Crie um repositório GitHub vazio chamado `prumo-backend`.
2. Envie o conteúdo desta pasta para a raiz do repositório (não envie `node_modules` nem `.env`).
3. Na Vercel, selecione **Add New → Project** e importe `prumo-backend`.
4. Use Framework Preset **Other** e Root Directory `./`.
5. Em **Settings → Environment Variables**, cadastre:
   - `DATABASE_URL`: connection string pooled do Neon.
   - `JWT_SECRET`: segredo forte, diferente de qualquer senha pessoal.
   - `JWT_EXPIRES_IN`: `7d`.
   - `CORS_ORIGIN`: URL de produção do frontend (por exemplo, `https://prumo-app.vercel.app`; substitua pela URL que a Vercel realmente atribuir).
   - `NODE_ENV`: `production`.
6. Faça o deploy e teste `https://SUA-URL-DA-API/health`. A resposta esperada inclui `"status":"ok"` e `"database":"connected"`.

O arquivo `vercel.json` encaminha as requisições para `api/index.mjs`, que exporta o Express como função serverless.

## Autenticação

`POST /api/v1/auth/login` recebe `{ "email": "...", "senha": "..." }` e retorna `{ "token", "usuario" }`. Nas rotas protegidas, envie `Authorization: Bearer SEU_TOKEN`.

## Rotas principais

- Públicas: `POST /usuarios`, `POST /auth/login`, `GET /usuarios/:usuario_id`, `GET /usuarios/:usuario_id/avaliacoes`, `GET /publicacoes`, `GET /publicacoes/:publicacao_id`.
- Usuário: `PATCH /usuarios/:usuario_id`, `DELETE /usuarios/:usuario_id`.
- Publicações: `POST /publicacoes`, `GET /publicacoes/minhas`, `PATCH /publicacoes/:publicacao_id`, `PATCH /publicacoes/:publicacao_id/status`, `DELETE /publicacoes/:publicacao_id`.
- Conversas e mensagens: `POST /publicacoes/:publicacao_id/conversas`, `GET /conversas`, `GET /conversas/:conversa_id`, `GET/POST /conversas/:conversa_id/mensagens`.
- Propostas: `GET/POST /publicacoes/:publicacao_id/propostas`, `PATCH /propostas/:id/status`, `POST /propostas/:id/aceitar`.
- Contratos: `GET /contratos`, `GET /contratos/:contrato_id`, `PATCH /contratos/:contrato_id/status`.
- Pagamentos: `GET/POST /contratos/:contrato_id/pagamentos`, `PATCH /pagamentos/:pagamento_id/status`.
- Avaliações: `POST /contratos/:contrato_id/avaliacoes`.
- Notificações: `GET /notificacoes`, `PATCH /notificacoes/:notificacao_id/lida`.

Erros são retornados em JSON no formato `{ "erro": "CODIGO", "mensagem": "descrição" }`.

## Verificações

```powershell
npm run check
npm test
```

A rota `/health` testa também a conexão com o PostgreSQL. O teste local das rotas que dependem de dados requer um banco Neon configurado.
