# MySQL + phpMyAdmin Setup (lms_portal)

## Prerequisites

- XAMPP/WAMP or MySQL server running
- phpMyAdmin: http://localhost/phpmyadmin/
- Database **`lms_portal`** already created

## 1. Create tables in phpMyAdmin

Open **lms_portal** → **SQL** tab → paste and run:

`api/sql/lms_portal.sql`

Or let the API auto-create tables on startup (`initMysqlTables`).

## 2. Configure API

Copy `api/.env.example` → `api/.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=lms_portal
DB_PORT=3306
PORT=5000
CORS_ORIGIN=http://localhost:3000
```

## 3. Install and run

```bash
cd api
npm install
npm run dev

cd client
npm start
```

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Save Contact Us form |
| GET | `/api/contact` | List submissions |
| GET | `/api/users` | List users |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |
| GET | `/api/health` | Health + MySQL status |

## Frontend routes

- Contact form: http://localhost:3000/contact
- Users CRUD: http://localhost:3000/users

## Folder mapping (your spec → this project)

| Requested | This repo |
|-----------|-----------|
| `backend/` | `api/` |
| `server.js` | `api/src/index.js` |
| `db/connection.js` | `api/src/config/mysql.js` |
| `routes/users.js` | `api/src/features/users/users.routes.js` |
| `controllers/usersController.js` | `api/src/features/users/users.controller.js` |

PostgreSQL (`pg`) remains for auth/courses/faq with in-memory fallbacks. **Contact Us and Users CRUD use MySQL.**
