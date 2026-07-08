# Online Complaint Management System — Backend (MERN)

Node.js / Express / MongoDB (Mongoose) REST API for an online complaint management app,
with JWT authentication, role-based access (user / agent / admin), complaint CRUD,
agent assignment, admin dashboard, and a per-complaint chat window.

## 1. Project Structure

```
complaint-app-backend/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── authController.js      # register/login/logout/profile
│   ├── complaintController.js # complaint CRUD, assign, status
│   ├── chatController.js      # per-complaint chat messages
│   ├── userController.js      # agent listing / lookup
│   └── adminController.js     # admin: users, agents, stats
├── middleware/
│   ├── auth.js                # protect (JWT) + authorize (roles)
│   └── errorHandler.js        # 404 + centralized error handler
├── models/
│   ├── User.js                # role: user | agent | admin
│   ├── Complaint.js
│   └── Message.js             # chat messages
├── routes/
│   ├── authRoutes.js
│   ├── complaintRoutes.js
│   ├── chatRoutes.js
│   ├── userRoutes.js
│   └── adminRoutes.js
├── utils/
│   ├── generateToken.js
│   └── seedAdmin.js           # creates first admin account
├── .env.example
├── package.json
└── server.js
```

## 2. Setup

```bash
cd complaint-app-backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI, JWT_SECRET, CLIENT_URL, ADMIN_EMAIL/PASSWORD, etc.

# start MongoDB locally, or use a MongoDB Atlas connection string in MONGO_URI

# create the first admin account
npm run seed:admin

# run in development (auto-restart)
npm run dev

# or run normally
npm start
```

The API will be available at `http://localhost:5000/api`.

## 3. Roles

- **user** — submits complaints, tracks their own complaints, chats with the assigned agent.
- **agent** — views complaints assigned to them, updates status, chats with the complainant.
- **admin** — full visibility: manage users/agents, assign complaints, view dashboard stats.
  Agent accounts are created only by an admin (`POST /api/admin/agents`); the first admin
  is created via `npm run seed:admin`.

## 4. Authentication

Send the JWT in the `Authorization` header on protected routes:

```
Authorization: Bearer <token>
```

Tokens are returned by `/api/auth/register` and `/api/auth/login`.

## 5. API Reference

### Auth — `/api/auth`
| Method | Route            | Access  | Description                  |
|--------|-------------------|---------|-------------------------------|
| POST   | `/register`       | Public  | Register a new user account   |
| POST   | `/login`          | Public  | Login, returns JWT            |
| POST   | `/logout`         | Private | Logout (client discards JWT)  |
| GET    | `/profile`        | Private | Get own profile               |
| PUT    | `/profile`        | Private | Update own profile/password   |

### Complaints — `/api/complaints`
| Method | Route             | Access          | Description                                   |
|--------|--------------------|-----------------|------------------------------------------------|
| POST   | `/`                | user            | Create a complaint                             |
| GET    | `/`                | any (scoped)    | List complaints (own/assigned/all by role)     |
| GET    | `/:id`             | owner/agent/admin | Get single complaint                        |
| PUT    | `/:id`             | owner (user)    | Edit complaint while still `pending`           |
| DELETE | `/:id`             | owner or admin  | Delete complaint                               |
| PUT    | `/:id/status`      | agent/admin     | Update status (assigned/in-progress/resolved…) |
| PUT    | `/:id/assign`      | admin           | Assign complaint to an agent                   |

Query filters supported on `GET /api/complaints`: `?status=&category=&priority=`

### Chat — `/api/chat`
| Method | Route                     | Access                     | Description                |
|--------|----------------------------|-----------------------------|-----------------------------|
| GET    | `/:complaintId`            | owner/assigned agent/admin | Get chat messages           |
| POST   | `/:complaintId`             | owner/assigned agent/admin | Send a chat message         |
| PUT    | `/:complaintId/read`        | owner/assigned agent/admin | Mark messages as read       |

### Users — `/api/users` (admin only)
| Method | Route      | Description               |
|--------|------------|----------------------------|
| GET    | `/agents`  | List all agents            |
| GET    | `/:id`     | Get a user's public profile|

### Admin — `/api/admin` (admin only)
| Method | Route                | Description                              |
|--------|------------------------|-------------------------------------------|
| GET    | `/dashboard`           | Summary stats (counts, status breakdown)  |
| GET    | `/users`               | List all users (role=user)                |
| GET    | `/agents`              | List all agents                           |
| POST   | `/agents`              | Create a new agent account                |
| PUT    | `/users/:id/status`    | Activate/deactivate a user or agent       |
| DELETE | `/users/:id`           | Delete a user or agent account            |
| GET    | `/complaints`          | List all complaints (filterable)          |

## 6. Error Responses

All errors return JSON in this shape:

```json
{
  "success": false,
  "message": "Human readable error message"
}
```

with an appropriate HTTP status code (400, 401, 403, 404, 500).

## 7. Next steps (frontend)

This backend is ready to pair with a React frontend. Suggested pages:
- Login / Register
- User dashboard: submit complaint, list/track own complaints, chat window
- Agent dashboard: list assigned complaints, update status, chat window
- Admin dashboard: stats, manage users/agents, assign complaints, view all complaints

Use `axios` with an interceptor that attaches the JWT from local storage to every request,
and store the token/role after login to control which UI is shown.
