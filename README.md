# Lapso API

API REST para gerenciamento de menus e reservas do Lapso,
restaurante fictício de alta gastronomia brasileira.

## Sobre o projeto

Projeto acadêmico desenvolvido na ECT/UFRN, no semestre 2026.1.

A aplicação oferece gerenciamento de menus, reservas,
autenticação de usuários e controle de acesso por permissões.

## Demonstração

- [API em produção](https://lapso-api.onrender.com)
- [Documentação Swagger](https://lapso-api.onrender.com/api-docs)
- [Visualização dos menus](https://lapso-api.onrender.com/menus-view)
- [Visualização das reservas](https://lapso-api.onrender.com/reservas-view)

## Tecnologias

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt
- Express Validator
- Swagger / OpenAPI
- Pug
- Render

## Funcionalidades

- Gerenciamento de menus degustação e executivos.
- Gerenciamento de reservas.
- Cadastro e autenticação de usuários.
- Controle de acesso baseado em papéis (RBAC).
- Validação de dados e tratamento de erros HTTP.
- Documentação interativa da API.
- Scripts de inicialização e recuperação de dados.

## Instalação local

Clone o repositório:

```bash
git clone https://github.com/martaisabelle/lapso-api.git
cd lapso-api
```

Instale as dependências:

```bash
npm ci
```

Configure o arquivo `.env` com base no `.env.example`.

Inicie o servidor:

```bash
npm run dev
```

Acesse:

- API: http://localhost:3000
- Swagger: http://localhost:3000/api-docs

## Endpoints

| Método | Rota | Acesso |
|---|---|---|
| GET | /api/menus | Público |
| GET | /api/menus/:id | Público |
| GET | /api/reservas | Admin |
| GET | /api/reservas/:id | Admin |
| POST | /api/auth/register | Público |
| POST | /api/auth/login | Público |
| POST | /api/menus | Admin |
| PUT | /api/menus/:id | Admin |
| DELETE | /api/menus/:id | Admin |
| POST | /api/reservas | Admin |
| PUT | /api/reservas/:id | Admin |
| DELETE | /api/reservas/:id | Admin |

## Autenticação e segurança

A autenticação utiliza JWT e senhas protegidas com bcrypt.

O cadastro público cria exclusivamente usuários comuns.
Operações administrativas exigem autenticação e permissão
de administrador.

### Respostas HTTP

| Código | Significado |
|---|---|
| 200 | Operação realizada com sucesso |
| 201 | Recurso criado |
| 400 | Dados inválidos |
| 401 | Falha de autenticação |
| 403 | Permissões insuficientes |
| 404 | Recurso não encontrado |
| 409 | Conflito de dados |
| 500 | Erro interno do servidor |

## Inicialização e recuperação de dados

Os scripts abaixo utilizam o banco configurado no arquivo `.env`.
Execute apenas em ambientes autorizados.

| Comando | Finalidade |
|---|---|
| npm run seed | Inicializar menus e reservas |
| npm run seed:menus | Recuperar menus originais |
| npm run seed:reservas | Inserir reservas demonstrativas |
| npm run seed:usuarios | Criar contas iniciais |

Os scripts verificam registros existentes antes da inserção.

Os menus são recuperados do arquivo `db.json`.
As reservas são reconstruções demonstrativas, não um backup
integral do banco original.

A criação de usuários é uma operação separada, com senhas
geradas aleatoriamente. Não compartilhe as senhas exibidas.

Em caso de falha na resolução DNS do MongoDB Atlas, os scripts
aceitam a variável opcional `DNS_SERVERS`.

## Licença

Consulte o arquivo LICENSE.
