# Company Equipment Tracker

## Overview
This is a full-stack application built for the **Full-Stack Developer Assessment**. It is designed to track company equipment requests, featuring JWT authentication, Role-Based Access Control (RBAC), and a responsive modern dashboard.

## Features Checklist (per Assessment Requirements)
- [x] **Authentication**: Secure Login/Register using JWT.
- [x] **Dashboard**:
  - **Admin**: Add equipment, view all requests, approve/reject requests.
  - **User**: View available equipment, request items, view personal request status.
- [x] **RBAC**: Enforced on both Frontend (rendering) and Backend (middleware).
- [x] **Database**: Sequelize ORM used. *Note: Switched to SQLite for portable, zero-config deployment (as permitted by "could use any" constraint), ensuring immediate runability.*
- [x] **Debugging**:
  - **Part B**: Frontend Debug & Optimization Report included.
  - **Part C**: Backend Debug & Security Report included.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Axios, React Router.
- **Backend**: Node.js, Express.js.
- **Database**: SQLite (via Sequelize).

## Setup & Run Instructions

### 1. Backend
```bash
cd server
npm install
# Create .env file (or copy .env.example)
cp .env.example .env
# Initialize Database
node create_db.js
# Seed Database (Optional - creates Admin user)
node seed.js
# Start Server
npm run dev
```

### 2. Frontend
```bash
cd client
npm install
npm run dev
```

### 3. Login Credentials (if seeded)
- **Admin**: `admin` / `admin123`
- **User**: Register a new user at `/register` or use API.

## Design Decisions
- **SQLite vs PostgreSQL**: While PostgreSQL was preferred, I chose SQLite for this submission to ensure the application runs immediately on any machine without requiring a specific local database server setup. Sequelize abstraction makes it trivial to switch back to Postgres by changing the dialect in `config/db.js`.
- **Modern UI**: Implemented a responsive design using Tailwind CSS with glassmorphism effects and visual status indicators for better UX.
- **Security**:
  - Passwords hashed with `bcrypt`.
  - API protected with `verifyToken` middleware.
  - SQL Injection prevention via Sequelize/Parameterized queries.

## Assessment Answers
- **Part B (Frontend)**: Detailed analysis and refactored code can be found in [PART_B.md](./PART_B.md).
- **Part C (Backend)**: Security analysis and refactored code can be found in [PART_C.md](./PART_C.md).

