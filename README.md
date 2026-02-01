# Prompt Optimization Webpage

A modern web application that leverages Claude AI to transform and optimize user prompts into more effective, professional versions. Built with React, TypeScript, Tailwind CSS, and Node.js with full Docker support.

## Overview

The Prompt Optimization Webpage is an AI-powered tool designed to help users craft better prompts for AI language models. By analyzing input prompts and applying prompt engineering best practices, the application delivers optimized versions that are clearer, more specific, and more likely to generate high-quality responses.

## Features

- **AI-Powered Optimization**: Integrates with Anthropic's Claude API (Sonnet 4.5) for intelligent prompt enhancement
- **Side-by-Side Layout**: Compare original and optimized prompts in a clean, intuitive interface
- **Dark/Light Mode**: Automatic theme detection with manual toggle support, persisted across sessions
- **Real-time Processing**: Fast, responsive prompt optimization with loading indicators
- **Copy to Clipboard**: Easily copy optimized prompts with a single click
- **Character Counter**: Track prompt length with visual feedback
- **Error Handling**: Comprehensive error messages and graceful degradation
- **Docker Support**: Containerized deployment for both development and production environments
- **TypeScript**: Fully typed for enhanced developer experience and code quality
- **Responsive Design**: Mobile-friendly interface that adapts to all screen sizes

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 20+** - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Docker Desktop for Windows** - [Download here](https://www.docker.com/products/docker-desktop) (for containerized deployment)
- **Anthropic API Key** - [Get your key here](https://console.anthropic.com/)

## Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "Promt Optimization Webpage"
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:

```env
ANTHROPIC_API_KEY=your_actual_api_key_here
NODE_ENV=development
VITE_API_URL=http://localhost:3001
```

### 3. Install Dependencies

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd ../backend
npm install
```

### 4. Run the Application

#### Option A: Local Development (without Docker)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:3001

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will run on http://localhost:5173

#### Option B: Docker Development Mode

```bash
# From project root
docker-compose -f docker-compose.dev.yml up
```

Access the application at http://localhost:5173

#### Option C: Docker Production Mode

```bash
# From project root
docker-compose up -d
```

Access the application at http://localhost

## Available Scripts

### Frontend Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Development | `npm run dev` | Start Vite dev server with HMR |
| Build | `npm run build` | TypeScript compilation + production build |
| Preview | `npm run preview` | Preview production build locally |
| Lint | `npm run lint` | Run ESLint on TypeScript/TSX files |

### Backend Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Development | `npm run dev` | Start server with hot reload (ts-node-dev) |
| Build | `npm run build` | Compile TypeScript to JavaScript |
| Start | `npm run start` | Run compiled production server |
| Clean | `npm run clean` | Remove dist directory |

## Docker Usage

### Development Mode

Uses hot reload and volume mounting for live code updates:

```bash
# Start services
docker-compose -f docker-compose.dev.yml up

# View logs
docker-compose -f docker-compose.dev.yml logs -f

# Stop services
docker-compose -f docker-compose.dev.yml down
```

**Services:**
- Frontend: http://localhost:5173 (Vite dev server)
- Backend: http://localhost:3001 (API)
- Database: localhost:5432 (PostgreSQL 16)

### Production Mode

Optimized multi-stage builds with nginx:

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes
docker-compose down -v
```

**Services:**
- Frontend: http://localhost (nginx)
- Backend: http://localhost:3001 (API)
- Database: Internal only (no exposed port)

### Utility Scripts

**Windows Batch:**
```bash
docker-start.bat
```

**Windows PowerShell:**
```powershell
.\docker-start.ps1
```

These scripts handle Docker Desktop startup, service management, and health checks.

## Project Structure

```
Promt Optimization Webpage/
├── frontend/                    # React + Vite + TypeScript frontend
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Header.tsx       # App header with theme toggle
│   │   │   ├── PromptInput.tsx  # Original prompt input area
│   │   │   ├── OptimizedOutput.tsx  # Optimized prompt display
│   │   │   ├── SubmitButton.tsx     # Submit button component
│   │   │   ├── LoadingSpinner.tsx   # Loading indicator
│   │   │   └── index.ts         # Component exports
│   │   ├── context/
│   │   │   └── ThemeContext.tsx # Theme management (dark/light)
│   │   ├── hooks/
│   │   │   └── useLocalStorage.ts   # Local storage hook
│   │   ├── services/
│   │   │   └── api.ts           # API client for backend
│   │   ├── styles/
│   │   │   └── index.css        # Global styles + Tailwind
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript type definitions
│   │   ├── App.tsx              # Main application component
│   │   └── main.tsx             # React entry point
│   ├── public/                  # Static assets
│   ├── index.html               # HTML template
│   ├── vite.config.ts           # Vite configuration
│   ├── tailwind.config.js       # Tailwind CSS configuration
│   ├── tsconfig.json            # TypeScript configuration
│   ├── Dockerfile               # Multi-stage production build
│   ├── nginx.conf               # nginx reverse proxy config
│   └── package.json             # Frontend dependencies
│
├── backend/                     # Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── routes/
│   │   │   └── optimize.ts      # POST /api/optimize endpoint
│   │   ├── services/
│   │   │   └── claudeService.ts # Claude API integration
│   │   ├── middleware/
│   │   │   ├── cors.ts          # CORS configuration
│   │   │   └── errorHandler.ts  # Global error handling
│   │   ├── config/
│   │   │   └── index.ts         # Environment configuration
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript type definitions
│   │   └── server.ts            # Express app setup
│   ├── Dockerfile               # Multi-stage production build
│   ├── tsconfig.json            # TypeScript configuration
│   └── package.json             # Backend dependencies
│
├── docker-compose.yml           # Production Docker configuration
├── docker-compose.dev.yml       # Development Docker configuration
├── .dockerignore                # Docker ignore patterns
├── .env.example                 # Environment variables template
├── docker-start.bat             # Windows batch startup script
├── docker-start.ps1             # PowerShell startup script
├── README.md                    # This file
├── DOCUMENTATION.md             # Technical documentation
└── SETUP.md                     # Detailed setup guide
```

## Technology Stack

**Frontend:**
- React 18.2
- TypeScript 5.2
- Vite 5.0
- Tailwind CSS 3.4
- PostCSS & Autoprefixer

**Backend:**
- Node.js 20
- Express 4.21
- TypeScript 5.7
- Anthropic SDK 0.32
- Helmet (security)
- Morgan (logging)
- Zod (validation)

**DevOps:**
- Docker & Docker Compose
- nginx (reverse proxy)
- PostgreSQL 16 (future persistence)
- Multi-stage builds

## API Endpoints

### Health Check
```
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-02-01T10:00:00.000Z",
  "service": "Prompt Optimization API",
  "version": "1.0.0"
}
```

### Optimize Prompt
```
POST /api/optimize
Content-Type: application/json

{
  "prompt": "write a story",
  "context": "for children ages 5-7" (optional)
}
```

**Response:**
```json
{
  "originalPrompt": "write a story",
  "optimizedPrompt": "Write a children's story appropriate for ages 5-7...",
  "improvements": [
    "Added specific target audience",
    "Included clear structure requirements",
    "Specified tone and style guidelines"
  ]
}
```

## Screenshots

*Coming soon - Add screenshots here*

## Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key | - | Yes |
| `NODE_ENV` | Environment mode | `development` | No |
| `PORT` | Backend server port | `3001` | No |
| `VITE_API_URL` | Backend API URL for frontend | `http://localhost:3001` | No |
| `DB_PASSWORD` | PostgreSQL password (production) | `postgres` | No |

## Security Considerations

- API keys stored in environment variables (never committed)
- CORS configured for allowed origins
- Helmet.js for security headers
- Input validation with Zod
- Rate limiting considerations (to be implemented)
- HTTPS recommended for production

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or contributions, please open an issue in the repository.

## Acknowledgments

- Built with [Claude AI](https://www.anthropic.com/claude) by Anthropic
- UI powered by [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide React](https://lucide.dev/)

---

**Built with Claude Code - Anthropic's AI-powered development assistant**
