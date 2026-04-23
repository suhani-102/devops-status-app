# Deployment Guide

## Deploy on Render.com (Free)

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) and sign up
3. Click **New** → **Blueprint**
4. Connect your GitHub repo
5. Render will auto-detect `render.yaml` and deploy both services

## Deploy with Docker

```bash
docker-compose up --build -d
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 3000/4000 | Server port |
| NODE_ENV | production | Environment |
