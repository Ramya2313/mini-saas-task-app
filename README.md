# 📋 TaskFlow — Mini SaaS Task App

A full-stack task management web application built with React, Node.js, Express, and PostgreSQL.

---

## 🚀 Features

- 🔐 User Authentication (Register & Login with JWT)
- ✅ Create, Update, and Delete Tasks
- 📌 Task Status Management (Todo → In Progress → Done)
- 🔒 Protected Routes (only logged-in users can access dashboard)
- 🗄️ PostgreSQL Database with Sequelize ORM

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React, React Router, Tailwind CSS |
| Backend    | Node.js, Express.js               |
| Database   | PostgreSQL, Sequelize ORM         |
| Auth       | JWT (jsonwebtoken), bcryptjs      |

---

## 📁 Project Structure

```
mini-saas-task-app/
│
├── backend/
│   ├── controllers/
│   │   ├── authController.js     # Register & Login logic
│   │   └── taskController.js     # CRUD task logic
│   ├── middlewares/
│   │   └── verifyToken.js        # JWT auth middleware
│   ├── models/
│   │   ├── index.js              # Sequelize DB connection
│   │   ├── User.js               # User model
│   │   └── Task.js               # Task model
│   ├── routes/
│   │   ├── authRoutes.js         # /api/auth routes
│   │   └── taskRoutes.js         # /api/tasks routes
│   ├── .env                      # Environment variables (do not push!)
│   └── server.js                 # Entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── Navbar.jsx         # Top navigation bar
        │   └── TaskItem.jsx       # Individual task card
        ├── pages/
        │   ├── Login.jsx          # Login page
        │   ├── Register.jsx       # Register page
        │   └── Dashboard.jsx      # Main task dashboard
        ├── services/
        │   └── api.js             # Axios API helper
        ├── App.jsx                # Router & protected routes
        └── index.css              # Tailwind CSS imports
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [PostgreSQL](https://www.postgresql.org/) v15+

### 1. Clone the repository

```bash
git clone https://github.com/your-username/mini-saas-task-app.git
cd mini-saas-task-app
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mini_saas_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

Create the PostgreSQL database:

```bash
psql -U postgres -c "CREATE DATABASE mini_saas_db;"
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The app will open at **http://localhost:3000**

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint             | Description      |
|--------|----------------------|------------------|
| POST   | /api/auth/register   | Register a user  |
| POST   | /api/auth/login      | Login a user     |

### Tasks (Protected — requires JWT)
| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| GET    | /api/tasks        | Get all tasks      |
| POST   | /api/tasks        | Create a task      |
| PUT    | /api/tasks/:id    | Update a task      |
| DELETE | /api/tasks/:id    | Delete a task      |

---

## 🔐 Environment Variables

| Variable       | Description                        |
|----------------|------------------------------------|
| PORT           | Backend server port (default 5000) |
| DB_HOST        | PostgreSQL host                    |
| DB_PORT        | PostgreSQL port (default 5432)     |
| DB_NAME        | Database name                      |
| DB_USER        | Database user                      |
| DB_PASSWORD    | Database password                  |
| JWT_SECRET     | Secret key for JWT signing         |
| JWT_EXPIRES_IN | JWT expiry duration (e.g. 7d)      |

---

## 📜 License

MIT License — feel free to use and modify.

---

## 👤 Author

**Naveen** — [GitHub](https://github.com/your-username)