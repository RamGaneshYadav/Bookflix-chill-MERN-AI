# Deployment Guide

## Backend Deployment

- Provision a Node.js environment on Render, Railway, or a Docker host.
- Set environment variables from `backend/.env.example`.
- Use MongoDB Atlas for the database.
- Configure Stripe secrets and webhook endpoint.

## Frontend Deployment

- Deploy the `frontend/build` folder using Vercel, Netlify, or any static host.
- Set `REACT_APP_API_URL` to the production backend API URL.
- Use Cloudflare or other CDN for caching static assets.

## Docker Deployment

1. Build containers:
   ```bash
   docker-compose up --build
   ```
2. Use `nginx.conf` to route `/api` to backend and serve frontend.

## CI/CD

- GitHub Actions automates install, test, and build on pushes to `main`.
- Add branch protections and review workflows for production releases.
