# Quick Start Guide

## Prerequisites
- Node.js v18 or higher
- An Anthropic API key (get one at https://console.anthropic.com/)

## Setup Steps

### 1. Install Dependencies
```bash
cd "d:\Projects\Promt Optimization Webpage\backend"
npm install
```

### 2. Configure Environment
Edit the `.env` file and add your Anthropic API key:
```env
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```

### 3. Run the Development Server
```bash
npm run dev
```

You should see:
```
==================================================
Prompt Optimization Backend
==================================================
Environment: development
Server running on port: 3001
Health check: http://localhost:3001/api/health
API endpoint: http://localhost:3001/api/optimize
==================================================
```

### 4. Test the API

#### Test Health Endpoint
Open your browser or use curl:
```bash
curl http://localhost:3001/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2026-02-01T...",
  "service": "Prompt Optimization API",
  "version": "1.0.0"
}
```

#### Test Optimization Endpoint
```bash
curl -X POST http://localhost:3001/api/optimize \
  -H "Content-Type: application/json" \
  -d "{\"prompt\": \"Write a story about a cat\"}"
```

Expected response:
```json
{
  "originalPrompt": "Write a story about a cat",
  "optimizedPrompt": "You are a creative storyteller...",
  "improvements": [
    "Added specific role definition",
    "Specified story structure and length",
    "..."
  ]
}
```

## Troubleshooting

### "ANTHROPIC_API_KEY is required" Error
- Make sure you've edited `.env` and added your actual API key
- The API key should start with `sk-ant-`

### Port 3001 Already in Use
Change the port in `.env`:
```env
PORT=3002
```

### CORS Errors from Frontend
Add your frontend URL to `.env`:
```env
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173,http://localhost:5174
```

## Production Build

```bash
# Build TypeScript to JavaScript
npm run build

# Run production server
npm start
```

## What's Next?

1. Update your frontend to call `http://localhost:3001/api/optimize`
2. Customize the prompt engineering system in `src/services/claudeService.ts`
3. Add additional routes as needed
4. Deploy to your preferred hosting platform

## Project Structure Overview

```
backend/
├── src/
│   ├── server.ts              # Main entry point
│   ├── config/index.ts        # Environment configuration
│   ├── routes/optimize.ts     # API routes
│   ├── services/claudeService.ts  # Claude API integration
│   ├── middleware/            # Express middleware
│   └── types/                 # TypeScript types
├── .env                       # Your configuration (DO NOT COMMIT)
├── package.json              # Dependencies
└── tsconfig.json             # TypeScript config
```

## Need Help?

Check the full README.md for detailed documentation.
