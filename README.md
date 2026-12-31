# BurgerLabX

BurgerLabX is a community-driven burger shop where customers browse products, build custom burgers, submit creations for review, and react to published community burgers. Administrators manage the catalog, review submissions, and manage orders.

## Technology

- Frontend: React, TypeScript, Vite, Fetch API, CSS Modules
- Backend: Java 17, Spring Boot 4.2.0, Spring Web MVC, Spring Security, Spring Data JPA, Hibernate
- Database: PostgreSQL
- Authentication: BCrypt passwords and server-side HTTP sessions

## Run locally

### PostgreSQL and backend

Create a PostgreSQL database named `BurgerLabX`, then provide connection settings through environment variables. The defaults are `jdbc:postgresql://localhost:5432/BurgerLabX` and database user `postgres`; `DB_PASSWORD` must be set in the environment.

```bash
export DB_URL=jdbc:postgresql://localhost:5432/BurgerLabX
export DB_USERNAME=postgres
export DB_PASSWORD=<your-local-postgres-password>
cd backend
./mvnw spring-boot:run
```

The backend listens on port `8883`. Hibernate updates the schema on startup. Set `SESSION_COOKIE_SECURE=true` when serving the backend over HTTPS so the session cookie is sent only over secure connections.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite runs at `http://localhost:5173`. The API base URL defaults to `http://localhost:8883`; set `VITE_API_BASE_URL` to override it. The backend accepts credentialed requests from the configured frontend origins (`FRONTEND_ORIGINS`).

### Existing development accounts

These accounts were added to the existing development database before automatic initialization was removed. They remain in that database, but a fresh database will not create them:

| Role | Email | Password |
|---|---|---|
| Customer | `customer@burgerlabx.test` | `Customer123!` |
| Administrator | `admin@burgerlabx.test` | `Admin123!` |

Passwords are stored as BCrypt hashes. The login page does not display these credentials.

## Authentication and permissions

Login establishes a server-side session and returns an HttpOnly, SameSite=Lax session cookie. The frontend sends cookies with API requests and obtains a CSRF token from `GET /api/session/csrf` before state-changing requests. Set `SESSION_COOKIE_SECURE=true` in production over HTTPS.

- Public: read products, ingredients, and published community burgers.
- CUSTOMER: create and view their own custom burgers, react to published burgers, create orders, and view only their own orders.
- ADMIN: manage products and ingredients, review or delete custom burgers, and view/update all orders.

The backend enforces these permissions; frontend navigation checks are only for user experience. Unauthenticated protected requests return 401; authenticated requests without the required role return 403.

## API routes

The backend exposes 23 non-authentication API routes:

| Method | Route | Access |
|---|---|---|
| GET | `/api/products[?category=...]` | Public |
| GET | `/api/products/{id}` | Public |
| POST, PUT | `/api/products`, `/api/products/{id}` | ADMIN |
| DELETE | `/api/products/{id}` | ADMIN |
| GET | `/api/ingredients[?type=...]` | Public |
| GET | `/api/ingredients/{id}` | Public |
| POST, PUT | `/api/ingredients`, `/api/ingredients/{id}` | ADMIN |
| DELETE | `/api/ingredients/{id}` | ADMIN |
| GET | `/api/custom-burgers/published` | Public |
| POST | `/api/custom-burgers` | CUSTOMER |
| GET | `/api/custom-burgers/mine` | CUSTOMER |
| GET | `/api/custom-burgers` | ADMIN |
| PUT | `/api/custom-burgers/{id}/approve`, `/api/custom-burgers/{id}/reject` | ADMIN |
| DELETE | `/api/custom-burgers/{id}` | ADMIN |
| PUT, DELETE | `/api/custom-burgers/{id}/reaction` | CUSTOMER |
| POST | `/api/orders` | CUSTOMER |
| GET | `/api/orders`, `/api/orders/{id}` | CUSTOMER or ADMIN |
| PUT | `/api/orders/{id}/status` | ADMIN |

Authentication/session routes are `GET /api/session/csrf`, `POST /api/session/login`, `GET /api/session/login` (current session), and `POST /api/session/logout`.

Orders are priced on the server. Product order items save the product name and purchase-time unit price; custom burger checkout prices the submitted ingredient IDs using current ingredient prices and the fixed builder base price. The frontend total and item prices are not accepted as authoritative values.

## Database data

The backend no longer inserts sample data on startup and does not delete existing records. A fresh database must be populated separately before catalog browsing, login, and checkout can be used. There is no user-registration endpoint.

## Project layout

```text
frontend/src/                 React UI, types, API service, and local presentation data
backend/src/main/java/        Spring controllers, services, entities, repositories, and config
backend/src/main/resources/   Application and profile configuration
agents-rules/                 Project and course-aligned implementation guidance
```

## Checks

```bash
cd frontend
npm run build
npm run lint

cd ../backend
./mvnw package -DskipTests
```
