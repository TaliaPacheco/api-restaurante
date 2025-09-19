# API Restaurante

API de gerenciamento de pedidos de mesas de um restaurante, desenvolvida com Node.js, Express e SQLite.

## 💻 Tecnologias

- Node.js
- TypeScript
- Express
- Knex.js
- SQLite3
- Zod (para validação)

## 🏗️ Estrutura do Projeto

```
src/
  ├── controller/         # Controladores da aplicação
  ├── database/          
  │   ├── migrations/    # Migrações do banco de dados
  │   ├── seeds/        # Seeds para população inicial do banco
  │   └── types/        # Tipos TypeScript para o banco de dados
  ├── middlewares/      # Middlewares do Express
  ├── routes/           # Rotas da aplicação
  └── utils/           # Utilitários e helpers
```

## 🚀 Funcionalidades

- Gestão de Produtos
- Gestão de Mesas
- Gestão de Sessões de Mesa
- Gestão de Pedidos
- Tratamento de Erros Personalizado
- Validação de Dados com Zod

## 🛠️ Instalação

1. Clone o repositório
```bash
git clone [url-do-repositorio]
```

2. Instale as dependências
```bash
npm install
```

3. Execute as migrações do banco de dados
```bash
npm run knex -- migrate:latest
```

4. (Opcional) Execute as seeds para popular o banco com dados iniciais
```bash
npm run knex -- seed:run
```

5. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

## 📚 API Endpoints

### Produtos
- `GET /products` - Lista todos os produtos
- `POST /products` - Cria um novo produto
- `PUT /products/:id` - Atualiza um produto
- `DELETE /products/:id` - Remove um produto

### Mesas
- `GET /tables` - Lista todas as mesas
- `POST /tables` - Cria uma nova mesa
- `PUT /tables/:id` - Atualiza uma mesa
- `DELETE /tables/:id` - Remove uma mesa

### Sessões de Mesa
- `GET /tables-sessions` - Lista todas as sessões
- `POST /tables-sessions` - Inicia uma nova sessão
- `PUT /tables-sessions/:id` - Atualiza uma sessão
- `DELETE /tables-sessions/:id` - Encerra uma sessão

### Pedidos
- `GET /orders` - Lista todos os pedidos
- `POST /orders` - Cria um novo pedido
- `PUT /orders/:id` - Atualiza um pedido
- `DELETE /orders/:id` - Remove um pedido

## 📝 Scripts

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run knex` - Executa comandos do Knex (migrações, seeds, etc)

## 🔒 Tratamento de Erros

A API possui um sistema robusto de tratamento de erros que inclui:
- Erros personalizados com `AppError`
- Validação de dados com Zod
- Middleware centralizado de tratamento de erros


