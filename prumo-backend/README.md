# Prumo — API (Backend)

## Descrição

O **Prumo** é um marketplace de serviços que aproxima pessoas que precisam de um serviço de profissionais que podem realizá-lo. Este repositório contém a API REST responsável pelas regras de negócio, autenticação, gerenciamento dos dados e comunicação com o banco de dados PostgreSQL.

A API foi desenvolvida como parte de um projeto acadêmico integrado e é consumida pela aplicação web progressiva (PWA) disponível no repositório [prumo-frontend](https://github.com/Geovanna-Lopes/prumo-frontend).

## Funcionalidades

- Cadastro, consulta, atualização e exclusão de usuários.
- Autenticação com e-mail e senha, utilizando tokens JWT.
- Cadastro, consulta, atualização de status e exclusão de publicações.
- Criação e gerenciamento de conversas e mensagens.
- Envio e gerenciamento de propostas.
- Criação e acompanhamento de contratos.
- Registro e atualização de pagamentos.
- Cadastro e consulta de avaliações.
- Consulta e atualização de notificações.
- Validação de dados e relacionamentos entre as entidades.
- Verificação da disponibilidade da API e da conexão com o banco de dados pela rota de saúde.

## Tecnologias utilizadas

- **Node.js 22** — ambiente de execução.
- **Express 4** — construção das rotas e da API HTTP.
- **Sequelize 6** — mapeamento objeto-relacional (ORM).
- **PostgreSQL** — banco de dados relacional.
- **Neon** — hospedagem do banco PostgreSQL.
- **JSON Web Token (JWT)** — autenticação.
- **bcryptjs** — hash de senhas.
- **Helmet, CORS e express-rate-limit** — medidas complementares de segurança e controle de requisições.
- **Vercel** — hospedagem da API.

## Entidades e relacionamentos

O banco de dados contempla nove entidades:

- **Usuário:** dados e credenciais dos participantes.
- **Publicação:** serviços anunciados pelos usuários.
- **Conversa:** comunicação entre publicador e interessado.
- **Mensagem:** mensagens vinculadas a uma conversa.
- **Proposta:** ofertas relacionadas a uma publicação.
- **Contrato:** formalização de uma proposta aceita.
- **Pagamento:** informações de pagamento vinculadas a um contrato.
- **Avaliação:** avaliação de um participante por outro após a contratação.
- **Notificação:** avisos destinados aos usuários.

As entidades são relacionadas por chaves estrangeiras e possuem restrições de integridade. O esquema SQL está disponível em `sql/schema.sql`.

## Pré-requisitos e instalação

### Pré-requisitos

- Node.js 22.x.
- npm.
- Git.
- Uma instância PostgreSQL acessível (o projeto utiliza Neon).
- Um cliente para testar requisições HTTP, como Postman ou Insomnia (opcional).

### Instalação

1. Clone o repositório e entre na pasta do backend:

   ```bash
   git clone https://github.com/Geovanna-Lopes/prumo-backend.git
   cd prumo-backend/prumo-backend
   ```

2. Instale as dependências:

   ```bash
   npm ci
   ```

3. Crie um arquivo `.env` a partir do modelo:

   **Windows PowerShell**
   ```powershell
   Copy-Item .env.example .env
   ```

   **Linux/macOS**
   ```bash
   cp .env.example .env
   ```

4. Configure no arquivo `.env` as variáveis necessárias:

   | Variável | Descrição |
   |---|---|
   | `DATABASE_URL` | String de conexão do PostgreSQL/Neon. |
   | `JWT_SECRET` | Chave secreta usada para assinar os tokens JWT. |
   | `JWT_EXPIRES_IN` | Tempo de validade dos tokens (padrão do projeto: `7d`). |
   | `CORS_ORIGIN` | Origem ou origens autorizadas a acessar a API. |
   | `NODE_ENV` | Ambiente de execução, como `development` ou `production`. |
   | `PORT` | Porta local da API (padrão: `3000`). |
   | `DB_LOGGING` | Habilita ou desabilita logs SQL. |

   Os valores reais de conexão e os segredos devem ser mantidos em variáveis de ambiente. **Não publique o arquivo `.env` nem compartilhe o `JWT_SECRET`.**

5. Crie ou atualize as tabelas do banco:

   ```bash
   npm run db:sync
   ```

## Uso

Para iniciar o servidor em modo de desenvolvimento:

```bash
npm run dev
```

Para iniciar em modo normal:

```bash
npm start
```

Por padrão, a API fica disponível em:

```
http://localhost:3000
```

A rota `/health` permite verificar o estado da aplicação e a conexão com o banco:

```
GET http://localhost:3000/health
```

As rotas da API são organizadas sob o prefixo `/api/v1`. Entre os principais grupos estão autenticação, usuários, publicações, conversas, mensagens, propostas, contratos, pagamentos, avaliações e notificações.

### Autenticação

O login é realizado por meio da rota `POST /api/v1/auth/login`, com e-mail e senha. Após a autenticação, a API retorna um token JWT. Nas rotas protegidas, o cliente deve enviar o token no cabeçalho:

```
Authorization: Bearer SEU_TOKEN
```

### Testes e verificação

Execute os testes automatizados e a verificação de sintaxe com:

```bash
npm test
npm run check
```

Algumas operações dependem de um banco de dados configurado e acessível.

## Estrutura do projeto

```
prumo-backend/
├── api/              # Entrada da aplicação na Vercel
├── src/
│   ├── config/       # Configurações
│   ├── controllers/  # Controladores das requisições
│   ├── middlewares/  # Middlewares
│   ├── models/       # Modelos Sequelize
│   ├── routes/       # Rotas da API
│   ├── scripts/      # Scripts de banco de dados
│   ├── services/     # Regras e serviços
│   └── utils/        # Funções auxiliares
├── sql/              # Esquema SQL
├── tests/            # Testes automatizados
├── .env.example      # Modelo de variáveis de ambiente
├── package.json
└── vercel.json
```

## Contribuição

Contribuições e sugestões de melhoria são bem-vindas. Para colaborar:

1. Crie uma cópia (fork) do repositório.
2. Crie uma branch para sua alteração.
3. Faça as modificações e execute os testes.
4. Envie um Pull Request descrevendo o que foi alterado.

Mantenha os padrões de organização do projeto e nunca inclua credenciais, tokens ou arquivos de ambiente nos commits.

## Autores

- **Equipe de desenvolvimento do Prumo** — projeto acadêmico.

> Antes da entrega final, substitua esta identificação pelos nomes completos dos integrantes responsáveis pelo projeto.
