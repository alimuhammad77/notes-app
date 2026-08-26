# Notes App — DevOps Practice Project

React + Express + MySQL | Docker + Docker Compose + GitHub Actions CI/CD

## Quick start
docker compose up --build

- Frontend: http://localhost:3000
- Backend:  http://localhost:5000/api/notes
- Health:   http://localhost:5000/health

## Run tests
cd backend && npm install && npm test

## GitHub secrets needed (for CI/CD build job)
DOCKERHUB_USERNAME, DOCKERHUB_TOKEN
