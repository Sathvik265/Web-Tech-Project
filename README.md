# Phiso Aid (MERN) - Boilerplate

This repository contains a minimal MERN-stack skeleton for the Phiso Aid project.

Structure:

- backend: Express + MongoDB API
- frontend: React SPA (simple router and pages)
- docker-compose.yml: optional local compose to run backend + mongo + frontend

Quick start (backend):

1. cd backend
2. npm install
3. copy `.env.example` to `.env` and set values
4. npm run dev

Quick start (frontend):

1. cd frontend
2. npm install
3. npm start

Notes:

- The backend uses JWT for auth. Use `scripts/createAdmin.js` to create an admin user.
- This is a simple starting point. Add validations, input sanitization, CORS rules, logging, tests, and CI as needed.
