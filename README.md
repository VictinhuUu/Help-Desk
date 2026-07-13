# TicketFlow — Sistema Profissional de Help Desk

TicketFlow é um sistema corporativo de abertura e gerenciamento de chamados técnicos
(Help Desk), pensado para uma empresa com ~300 colaboradores. Foi construído como
projeto de portfólio full stack, com arquitetura em camadas, boas práticas
(Clean Code / SOLID), segurança com JWT + Spring Security e experiência de
usuário inspirada em Jira Service Management, Zendesk e Linear.

## Stack

**Backend**
- Java 21, Spring Boot 3
- Spring Security + JWT (jjwt)
- Spring Data JPA / Hibernate
- PostgreSQL 16 + Flyway
- Bean Validation, MapStruct, Lombok
- WebSocket (STOMP) para chat/notificações em tempo real
- Swagger / OpenAPI (springdoc)
- JUnit 5 + Spring Boot Test

**Frontend**
- React 18 + TypeScript + Vite
- Tailwind CSS
- Axios, React Router DOM, React Hook Form + Zod
- TanStack Query, Context API
- Lucide Icons, Recharts, Framer Motion
- SockJS + STOMP client

**Infra**
- Docker + Docker Compose (backend, frontend, postgres)
- Flyway migrations versionadas

## Como rodar

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- API:      http://localhost:8080/api
- Swagger:  http://localhost:8080/api/swagger-ui.html
- Postgres: localhost:5432 (user `ticketflow` / pass `ticketflow`)

Usuário administrador criado via seed:
- **email:** `admin@ticketflow.com`
- **senha:** `Admin@123`

## Estrutura

```
ticketflow/
├── backend/            # Spring Boot (Maven)
│   └── src/main/java/com/ticketflow/
│       ├── controller/
│       ├── service/
│       ├── repository/
│       ├── entity/
│       ├── dto/
│       ├── mapper/
│       ├── config/
│       ├── security/
│       ├── validation/
│       ├── exception/
│       ├── util/
│       └── websocket/
├── frontend/           # React + Vite
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── hooks/
│       ├── services/
│       ├── contexts/
│       ├── routes/
│       ├── types/
│       ├── utils/
│       └── assets/
└── docker-compose.yml
```

## Perfis

- **USER**: abre chamados, envia mensagens e anexos, edita perfil.
- **TECH**: assume chamados, altera status, responde, encerra.
- **ADMIN**: gerencia usuários, técnicos, categorias, departamentos e relatórios.

## Endpoints principais

- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET  /api/tickets` (paginação, filtros, ordenação)
- `POST /api/tickets`
- `GET  /api/tickets/{id}`
- `PUT  /api/tickets/{id}/status`
- `POST /api/tickets/{id}/assign`
- `POST /api/tickets/{id}/messages`
- `POST /api/tickets/{id}/attachments`
- `GET  /api/categories`  `POST /api/categories`
- `GET  /api/departments` `POST /api/departments`
- `GET  /api/users` `POST /api/users` `PUT /api/users/{id}` `DELETE /api/users/{id}`
- `GET  /api/reports/*`

WebSocket:
- Endpoint STOMP: `/api/ws` (SockJS)
- Tópico por chamado: `/topic/tickets/{id}`
- Notificações do usuário: `/user/queue/notifications`

## Testes

```bash
cd backend && ./mvnw test
```

## Licença

MIT — projeto criado para fins de portfólio.
