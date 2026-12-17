# Todo Management

Full-stack multi-company Todo Management application with role-based access (`admin` and employee/user accounts), JWT authentication, and optional email notifications.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, React Router DOM, Tailwind CSS, Bootstrap / React-Bootstrap, React Toastify
- **Backend:** Node.js, Express 5, TypeScript, TypeORM, MySQL (`mysql2`), JWT (`jsonwebtoken`), `bcrypt` / `bcryptjs`, Nodemailer

---

## Project Structure

```text
TodoManagement/
├── README.md
├── backend/                          # Express + TypeORM + MySQL API
│   ├── .env                          # Local environment variables (git-ignored)
│   ├── .gitignore
│   ├── package.json
│   ├── tsconfig.json
│   ├── dist/                         # Compiled JavaScript output (npm run build)
│   └── src/
│       ├── server.ts                 # Express app setup, /health route, DB init & server start
│       ├── config/
│       │   └── data-source.ts        # TypeORM DataSource & MySQL SSL/connection config
│       ├── entities/                 # TypeORM database entities
│       │   ├── Company.ts
│       │   ├── Todo.ts
│       │   └── User.ts
│       ├── middleware/               # Auth & authorization middleware
│       │   ├── verifyToken.ts        # Validates JWT bearer token
│       │   └── isAdmin.ts            # Restricts routes to admin users
│       ├── routes/                   # Express route definitions
│       │   ├── authRoutes.ts         # /api/auth
│       │   ├── todoRoutes.ts         # /api/todos
│       │   └── adminRoutes.ts        # /api/admin
│       ├── controllers/              # Request/response handlers
│       │   ├── authController.ts
│       │   ├── todoController.ts
│       │   ├── adminTodoController.ts
│       │   └── adminEmployeeController.ts
│       ├── services/                 # Business logic & DB queries
│       │   ├── authService.ts
│       │   ├── todoService.ts
│       │   ├── adminTodoService.ts
│       │   └── adminEmployeeService.ts
│       └── types/
│           └── auth.ts               # Shared auth TypeScript types
│
└── frontend/                         # React + Vite + TypeScript UI
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── logo.png
    ├── package.json
    ├── README.md
    ├── tsconfig.json
    ├── vercel.json                   # SPA rewrite rule for Vercel
    ├── vite.config.js                # Vite config & /api dev proxy
    ├── dist/                         # Production static build (npm run build)
    ├── public/                       # Static assets (favicon, logos, manifest, robots.txt)
    └── src/
        ├── App.tsx                   # Route definitions & global auth/toast setup
        ├── main.tsx                  # React entry point
        ├── index.css                 # Global styles
        ├── logo.svg
        ├── vite-env.d.ts
        ├── types/
        │   └── index.ts              # Frontend TypeScript interfaces
        ├── utils/
        │   └── api.ts                # API base URL (VITE_API_URL) & auth helpers
        └── MyComponents/             # Pages and UI components
            ├── About.tsx
            ├── AddTodo.tsx
            ├── AdminAddTodo.tsx
            ├── AdminAddTodoPage.tsx
            ├── AdminDashboard.tsx
            ├── DarkModeToggle.tsx
            ├── DashboardPage.tsx
            ├── Footer.tsx
            ├── Header.tsx
            ├── HomePage.tsx
            ├── LoginPage.tsx
            ├── SignUpPage.tsx
            ├── TodoItem.tsx
            └── Todos.tsx
```

---

## API Routes

- **Health Check:** `GET /health`
- **Auth (`/api/auth`):**
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
- **Todos (`/api/todos`, requires JWT):**
  - `GET /api/todos/`
  - `POST /api/todos/add`
  - `PATCH /api/todos/update/:id`
  - `DELETE /api/todos/delete/:id`
- **Admin (`/api/admin`, requires JWT + Admin):**
  - `POST /api/admin/add`
  - `GET /api/admin/employees`
  - `POST /api/admin/employees`
  - `DELETE /api/admin/employees/:id`

---

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
NODE_ENV=development

# Option 1: Single connection URI (e.g. Aiven / cloud MySQL)
DATABASE_URL=mysql://user:password@host:port/database?ssl-mode=REQUIRED

# Option 2: Individual MySQL variables (for local MySQL)
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=todo_list
DB_SYNCHRONIZE=true
DB_SSL=false
# Optional CA certificate PEM content (with \n escaped) when DB_SSL=true
# DB_CA_CERT=

# Auth
JWT_SECRET=your_super_secret_key

# Optional Nodemailer credentials
EMAIL_USER=
EMAIL_PASS=
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Local Development

### 1. Start the Backend

```bash
cd backend
npm install
npm run dev
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

### Build for Production

```bash
# Backend (outputs to backend/dist)
cd backend
npm run build
npm start

# Frontend (outputs to frontend/dist)
cd frontend
npm run build
```

---

## Free Deployment Setup (Aiven + Render + Vercel)

1. **Database (Aiven MySQL):** Copy the **Service URI** (`mysql://...?ssl-mode=REQUIRED`).
2. **Backend (Render Web Service):**
   - Root Directory: `backend`
   - Build Command: `npm install --include=dev && npm run build`
   - Start Command: `npm start`
   - Health Check Path: `/health`
   - Env Vars: `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production` (plus optional `EMAIL_USER`, `EMAIL_PASS`)
3. **Frontend (Vercel):**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Env Var: `VITE_API_URL=https://<your-render-backend>.onrender.com/api`
