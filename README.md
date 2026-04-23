# My DevOps Status App

A student DevOps dashboard web app recreated using **AI Code Generation** (Claude by Anthropic) as part of Assignment 3.

## Features
- Student profile display (name, enrollment, branch, semester)
- Attendance progress tracker with visual progress bar
- Assignment submission status tracker
- Mid/End semester marks display
- Feedback/comments submission form

## Tech Stack
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js + Express REST API
- **Deployment**: Docker + Render.com

## Project Structure
```
├── frontend/        # HTML/CSS/JS frontend
├── backend/         # Express REST API
├── src/             # Shared utilities
├── client/          # API client helpers
├── server.js        # Frontend static server
├── docker-compose.yml
├── render.yaml
└── package.json
```

## How to Run Locally

### Without Docker
```bash
# Install dependencies
npm install

# Start frontend server
npm start

# In a new terminal, start backend
npm run backend
```

Open http://localhost:3000

### With Docker
```bash
docker-compose up --build
```

## How This Was Built
This app was recreated using **Claude (claude.ai)** — an AI assistant by Anthropic — as a demonstration of AI-powered code generation for the DevOps course Assignment 3.

The original app was analyzed from screenshots, and Claude generated the full frontend UI, backend REST API, Docker configuration, and deployment files.

**Assignment**: OST DevOps Course — Assignment 3  
**Option chosen**: Create same App using Code Generation  
**Tool used**: Claude by Anthropic (claude.ai)
