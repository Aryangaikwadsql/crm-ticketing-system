# SupportDesk CRM — Customer Support Ticketing System

A full-stack Customer Support Ticketing CRM built with React, Node.js/Express, and SQLite. Built as a production-ready MVP for a hiring assignment.

---

## Features

- **Create Tickets** — Validated form with auto-generated Ticket IDs (TKT-001, TKT-002...)
- **List Tickets** — Responsive table with all ticket details
- **Real-time Search** — Search across customer name, email, subject, description, and Ticket ID
- **Filter by Status** — Dropdown filter: Open, In Progress, Closed
- **Ticket Detail Page** — Full ticket info, status update, notes history
- **Add Notes/Comments** — Internal notes per ticket with timestamps
- **Update Status** — Change ticket status from the detail page

---

## Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Frontend  | React 18 + Vite             |
| Styling   | Tailwind CSS                |
| HTTP      | Axios + React Router DOM    |
| Backend   | Node.js + Express.js        |
| Database  | SQLite via sql.js (pure JS) |
| Fonts     | DM Sans + DM Mono           |

---

## Project Structure

```
crm/
├── backend/
│   ├── controllers/
│   │   └── ticketController.js   # Business logic for all endpoints
│   ├── database/
│   │   └── db.js                 # SQLite init + helper functions
│   ├── middleware/
│   │   └── validators.js         # Input validation + error handler
│   ├── routes/
│   │   └── tickets.js            # Express router
│   ├── utils/
│   │   └── generateTicketId.js   # Auto-increment ticket ID generator
│   ├── server.js                 # App entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── StatusBadge.jsx   # Reusable status pill component
    │   ├── layouts/
    │   │   └── Navbar.jsx        # Top navigation bar
    │   ├── pages/
    │   │   ├── HomePage.jsx      # Ticket list + search + filter
    │   │   ├── CreateTicketPage.jsx  # New ticket form
    │   │   └── TicketDetailPage.jsx  # View/update a ticket
    │   ├── services/
    │   │   └── api.js            # Centralized Axios API functions
    │   ├── App.jsx               # Routes
    │   ├── main.jsx              # React entry point
    │   └── index.css             # Tailwind + global styles
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## Local Setup

### Prerequisites

- Node.js 18+
- npm

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/crm-ticketing
cd crm-ticketing
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The backend runs at `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
cp .env.example .env
# Edit .env: VITE_API_URL=http://localhost:5000
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`

---

## Environment Variables

**Backend** (`backend/.env`):
```
PORT=5000
FRONTEND_URL=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```
VITE_API_URL=http://localhost:5000
```

---

## API Endpoints

| Method | Endpoint                  | Description                        |
|--------|---------------------------|------------------------------------|
| POST   | `/api/tickets`            | Create a new ticket                |
| GET    | `/api/tickets`            | List tickets (search + filter)     |
| GET    | `/api/tickets/:ticket_id` | Get single ticket with notes       |
| PUT    | `/api/tickets/:ticket_id` | Update status and/or add a note    |
| GET    | `/health`                 | Health check                       |

### Query Parameters for GET /api/tickets

| Param    | Type   | Example        | Description                    |
|----------|--------|----------------|--------------------------------|
| `search` | string | `?search=jane` | Searches name/email/subject/ID |
| `status` | string | `?status=Open` | Filters by status              |

---

## Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build
# Push to GitHub, then connect repo to Vercel
# Set env var: VITE_API_URL=https://your-backend.onrender.com
```

### Backend → Render

1. Push backend to GitHub
2. Create a new **Web Service** on Render
3. Set:
   - Build command: `npm install`
   - Start command: `npm start`
4. Add env variables:
   - `FRONTEND_URL=https://your-app.vercel.app`
   - `PORT=5000` (Render sets this automatically)

> **Note**: SQLite stores data on the server's local filesystem. On Render's free tier, the disk resets on redeploy. For production persistence, use Render's persistent disk or migrate to PostgreSQL.

---

## Screenshots

| Page            | Description                          |
|-----------------|--------------------------------------|
| Home            | Ticket list with search and filter   |
| Create Ticket   | Form with validation                 |
| Ticket Detail   | Full view with status update + notes |

---

## Architecture Decisions

- **sql.js over better-sqlite3**: Pure JavaScript SQLite avoids native compilation issues across environments. Trade-off: slightly larger package size.
- **No Redux**: useState + useEffect is sufficient for this scope. Avoids over-engineering.
- **Centralized API service**: `services/api.js` keeps all Axios calls in one place — easy to swap base URLs or add auth headers later.
- **Parameterized SQL queries**: All queries use `?` placeholders — protects against SQL injection.
- **LIKE search on backend**: Filtering happens in SQL for efficiency — no full dataset loaded into memory.

---

## Interview Talking Points

1. **Why SQLite?** Lightweight, zero-configuration, file-based. Perfect for MVPs. Easy to swap for PostgreSQL later.
2. **Why sql.js?** Avoids native binary compilation (gyp), so it works across all environments without build tools.
3. **Search approach**: Parameterized LIKE queries on the server — more scalable than client-side filtering.
4. **Ticket ID generation**: Queries last inserted ID and increments — simple and readable. Not UUID-based to stay human-readable.
5. **Error handling**: Three layers — client-side validation, server-side validation middleware, and global error handler.

---

## Common Issues

**Backend won't start:**
- Make sure you're in the `backend/` folder and ran `npm install`
- Check `.env` exists with correct PORT

**Frontend can't reach backend:**
- Confirm `VITE_API_URL` in `frontend/.env` matches your backend URL
- Make sure `FRONTEND_URL` in backend `.env` matches your frontend URL (CORS)

**Tickets not persisting after restart:**
- The `tickets.db` file is saved in `backend/database/`. Check it exists after creating a ticket.
