# AI Skills 4 You — LMS Monorepo

Full-stack Learning Management System with React CRA frontend and Express + PostgreSQL backend.

## Project Structure

```
LMS_PROJECT_APP/
├── api/              # Node.js + Express + PostgreSQL
├── client/           # React SPA (Create React App)
├── docker-compose.yml
├── .cursor/
│   ├── rules/        # Feature rules (home-page, courses, signin, etc.)
│   └── skills/       # HomePage, lms, lms-postgres, lms-vitest, lms-git
└── package.json
```

## Client Structure (CRA)

```
client/
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── modules/      # Page modules (Home, Courses, SignIn, dashboard/)
│   ├── services/
│   ├── routes/
│   ├── App.js
│   └── index.js
├── package.json
└── .gitignore
```

## Quick Start

```bash
npm run install:all
npm run api:dev          # Terminal 1 — API on :5000
npm run client:start     # Terminal 2 — Client on :3000
```

## Demo Accounts

| User ID | Password | Role |
|---------|----------|------|
| STU001 | student123 | Student |
| FAC001 | faculty123 | Faculty |
| ADM001 | admin123 | Admin |

## Cursor Rules

Feature rules: `home-page.mdc`, `courses.mdc`, `registration.mdc`, `signin.mdc`, `external-data.mdc`, `dashboard.mdc`

Skills: `.cursor/skills/HomePage/skill.md`
