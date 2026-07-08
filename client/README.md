# Customer Care Registry — Frontend (React + Vite)

The React client for the Online Complaint Management System. Pairs with the
Express/MongoDB backend (`complaint-app-backend`).

## Design concept

The UI is styled as a **registry office / case-file system**: complaints are shown as
folder-tab cards with a monospace tracking number (`CCR-YYYY-XXXXXX`), status is shown
as a rotated ink-stamp badge, and the sidebar reads like a directory board. Palette: ink
navy, cool paper background, muted stamp colors (brick red / brass / forest green).
Fonts: Fraunces (display), Inter (body), IBM Plex Mono (ticket numbers & timestamps).

## Setup

```bash
cd customer-care-registry-frontend
npm install
cp .env.example .env
# edit .env if your backend isn't running on http://localhost:5000

npm run dev
```

Open `http://localhost:5173`. Make sure the backend (`complaint-app-backend`) is running
and `VITE_API_URL` points at it (default `http://localhost:5000/api`).

## Structure

```
src/
├── api/axios.js            # axios instance, attaches JWT, handles 401s
├── context/AuthContext.jsx # login/register/logout, session persisted in localStorage
├── components/
│   ├── layout/              # Sidebar, AppLayout, ProtectedRoute (role-gated)
│   ├── ui/                  # Button, Input, Field (Select/TextArea), EmptyState, StatCard
│   ├── complaints/           # ComplaintCard, StatusStamp, PriorityTag
│   └── chat/ChatWindow.jsx  # polling chat thread per complaint
├── pages/
│   ├── Login.jsx / Register.jsx
│   ├── UserDashboard.jsx / NewComplaint.jsx / ComplaintDetail.jsx
│   ├── AgentDashboard.jsx
│   └── AdminDashboard.jsx / AdminComplaints.jsx / AdminAgents.jsx / AdminUsers.jsx
├── utils/format.js          # ticket ID + date formatting
└── App.jsx                  # routes, role-based access
```

## Roles & flows

- **User**: register/login → file a complaint → track status → chat with the assigned agent.
- **Agent**: login → see assigned cases → update status → chat with the customer.
- **Admin**: login → dashboard stats → view all complaints → assign to agents →
  manage agent and customer accounts (activate/deactivate).

Only an admin can create agent accounts (`Admin → Agents → Add Agent`). Public
registration always creates a customer ("user") account, matching the backend.

## Notes

- Auth session (JWT + user info) is stored in `localStorage` under `ccr_token` / `ccr_user`.
  A 401 response automatically clears the session and redirects to `/login`.
- The chat window polls every 4 seconds for new messages — good enough for a first version;
  swap in Socket.IO/websockets later for real-time push if needed.
- Run `npm run build` to produce a production build in `dist/`.
