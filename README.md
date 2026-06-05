# Streaming de Vídeos — Backend Project 01 V2

Projeto evoluído para uma API REST com **Express.js**, **JWT** e **MongoDB**, baseado no backend-project-01 original.

##  Equipe

| Nome | RA |
|------|----|
| Mauricio Alves de Aquino | 2564556 |
| Leonardo Pereira Jorge | 2503689 |

---

## Tecnologias

- **Node.js** — runtime JavaScript
- **Express.js** — servidor HTTP
- **MongoDB** — banco de dados NoSQL
- **jsonwebtoken** — autenticação JWT
- **bcrypt** — criptografia de senhas
- **uuid** — geração de IDs únicos
- **dotenv** — variáveis de ambiente
- **cors** — habilita CORS
- **nodemon** — desenvolvimento local

---

## Estrutura do Projeto

```text
src/
├── db/
│   └── connect.js
├── controllers/
│   ├── auth.controller.js
│   ├── users.controller.js
│   ├── videos.controller.js
│   ├── playlists.controller.js
│   └── favorites.controller.js
├── services/
│   └── auth.service.js
├── routes/
│   ├── auth.routes.js
│   ├── users.routes.js
│   ├── videos.routes.js
│   ├── playlists.routes.js
│   └── favorites.routes.js
├── middlewares/
│   ├── auth.middleware.js
│   ├── error.middleware.js
│   └── validation.middleware.js
├── users/
├── videos/
├── playlists/
├── favorites/
├── validators/
├── logger/
├── app.js
└── server.js
```

---

## Collections do MongoDB

### `users`
- `_id`: UUID v4
- `name`: String
- `email`: String (único)
- `password`: String (hash bcrypt)
- `age`: Number
- `createdAt`: Date
- `updatedAt`: Date

### `videos`
- `_id`: UUID v4
- `name`: String
- `url`: String
- `category`: String
- `duration`: Number
- `count`: object `{ like, dislike }`
- `userId`: UUID
- `createdAt`: Date
- `updatedAt`: Date

### `playlists`
- `_id`: UUID v4
- `name`: String
- `userId`: UUID
- `videoId`: Array de UUIDs
- `createdAt`: Date
- `updatedAt`: Date

### `favoritos`
- `_id`: UUID v4
- `userId`: UUID
- `videoId`: UUID
- `createdAt`: Date

---

## Como Executar

### Pré-requisitos
- Node.js 18+
- MongoDB ou Docker

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure o `.env`

Crie um arquivo `.env` na raiz:

```env
MONGO_URI=mongodb://localhost:27017
MONGO_DB_NAME=utfpr_backend
PORT=3000
JWT_SECRET=seu_super_secreto_jwt_aqui
```

### 3. Inicie o banco de dados

Se estiver usando Docker:

```bash
docker-compose up -d
```

### 4. Inicie a API

```bash
npm run dev
```

---

## Endpoints

### Auth
- `POST /auth/register` → cria usuário e retorna `{ "insertedId": "<id>" }`
- `POST /auth/login` → retorna `{ "token": "<jwt>" }`

### Usuários
- `GET /users` → lista usuários
- `GET /users/:id` → retorna usuário
- `GET /users/me` → retorna perfil do usuário autenticado
- `PUT /users/:id` → atualiza usuário
- `DELETE /users/:id` → `{ "message": "Usuário deletado com sucesso" }`

### Vídeos
- `POST /videos` → cria vídeo e retorna `{ "insertedId": "<id>" }`
- `GET /videos` → lista vídeos
- `GET /videos/:id` → retorna vídeo
- `PUT /videos/:id` → atualiza vídeo
- `DELETE /videos/:id` → `{ "message": "Vídeo deletado com sucesso" }`

### Playlists
- `POST /playlists` → cria playlist e retorna `{ "insertedId": "<id>" }`
- `GET /playlists` → lista playlists do usuário
- `GET /playlists/:id` → retorna playlist
- `PUT /playlists/:id` → atualiza playlist
- `DELETE /playlists/:id` → `{ "message": "Playlist deletada com sucesso" }`

### Favoritos
- `POST /favorites/:videoId` → cria favorito e retorna `{ "insertedId": "<id>" }`
- `GET /favorites` → lista favoritos
- `DELETE /favorites/:videoId` → `{ "message": "Favorito removido com sucesso" }`

---

## Autenticação

Endpoints protegidos exigem o header:

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## Tratamento de Erros

Respostas de erro retornam objeto com `message`:

```json
{ "message": "Descrição do erro" }
```

---

## Postman

Collection disponível em `UTFPR-Backend-V2.postman_collection.json`.

---

## Observações

- As senhas são criptografadas com `bcrypt`.
- O token JWT é gerado em login e utilizado para proteger rotas.
- A API utiliza arquitetura em camadas com controllers, services, rotas e repositórios.
