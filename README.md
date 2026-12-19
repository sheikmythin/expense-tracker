# Expense Tracker

A full-stack Expense Tracker application built using React, Node.js, Express, and SQLite. It allows users to manage and track their daily expenses.

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- SQLite
- better-sqlite3

## Project Structure

```text
Expense Tracker/
├── client/
├── server/
│   ├── config/
│   │   └── database.js
│   ├── seed.js
│   ├── seed.json
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd "Expense Tracker"
```

### 2. Run the Backend

```bash
cd server
npm install
npm run seed
npm start
```

Backend runs at:

`http://localhost:5000`

### 3. Run the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/expenses | Get all expenses |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Database

SQLite is used to store expense records persistently.

## Seed Data

Sample expense records are provided through `seed.json` and can be inserted using:

```bash
npm run seed
```

## AI Tools

ChatGPT was used for learning, debugging, and development assistance.