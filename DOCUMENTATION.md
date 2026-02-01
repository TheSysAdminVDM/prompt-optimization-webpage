# Technical Documentation

Comprehensive technical documentation for the Prompt Optimization Webpage project.

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Technology Stack](#technology-stack)
3. [Frontend Architecture](#frontend-architecture)
4. [Backend Architecture](#backend-architecture)
5. [API Documentation](#api-documentation)
6. [Claude API Integration](#claude-api-integration)
7. [Theme System](#theme-system)
8. [Docker Configuration](#docker-configuration)
9. [Environment Variables](#environment-variables)
10. [Security Considerations](#security-considerations)
11. [Performance Optimizations](#performance-optimizations)
12. [Troubleshooting Guide](#troubleshooting-guide)
13. [Development Workflow](#development-workflow)
14. [Testing Strategy](#testing-strategy)

## Architecture Overview

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Browser                          │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │              React SPA (Port 5173/80)                     │  │
│  │  ┌─────────────┐  ┌──────────────┐  ┌─────────────────┐  │  │
│  │  │   Header    │  │  PromptInput │  │ OptimizedOutput │  │  │
│  │  │ (Theme Btn) │  │   (Textarea) │  │   (Display)     │  │  │
│  │  └─────────────┘  └──────────────┘  └─────────────────┘  │  │
│  │                                                             │  │
│  │  ┌──────────────────────────────────────────────────────┐  │  │
│  │  │          ThemeContext (Dark/Light Mode)              │  │  │
│  │  └──────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP POST /api/optimize
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Express Backend (Port 3001)                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    Middleware Stack                       │  │
│  │  ┌──────────┐ ┌──────┐ ┌────────┐ ┌──────────────────┐  │  │
│  │  │  Helmet  │→│ CORS │→│ Morgan │→│   Body Parser    │  │  │
│  │  └──────────┘ └──────┘ └────────┘ └──────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                        Routes                             │  │
│  │  ┌────────────────┐  ┌──────────────────────────────┐    │  │
│  │  │  GET /health   │  │  POST /api/optimize          │    │  │
│  │  └────────────────┘  └──────────────────────────────┘    │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                      Services                             │  │
│  │  ┌──────────────────────────────────────────────────────┐ │  │
│  │  │              ClaudeService                           │ │  │
│  │  │  - optimizePrompt()                                  │ │  │
│  │  │  - healthCheck()                                     │ │  │
│  │  └──────────────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ API Call
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Anthropic Claude API                       │
│                    (claude-sonnet-4-5-20250929)                 │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Prompt Engineering & Optimization                        │  │
│  │  - Clarity Enhancement                                    │  │
│  │  - Specificity Improvements                               │  │
│  │  - Structure Optimization                                 │  │
│  │  - Best Practices Application                             │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### Request Flow

1. **User Input**: User enters prompt in the frontend textarea
2. **Client Validation**: Frontend validates input (non-empty, length)
3. **API Request**: Frontend sends POST to `/api/optimize`
4. **Server Middleware**: Request passes through Helmet, CORS, parsing
5. **Route Handler**: Optimize route receives and validates request (Zod)
6. **Service Call**: ClaudeService.optimizePrompt() is invoked
7. **Claude API**: Request sent to Anthropic with system prompt
8. **Response Processing**: JSON parsed, validated, and formatted
9. **Client Update**: Frontend displays optimized prompt
10. **Error Handling**: Any errors caught and displayed to user

## Technology Stack

### Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI framework |
| TypeScript | 5.2.2 | Type safety |
| Vite | 5.0.8 | Build tool & dev server |
| Tailwind CSS | 3.4.0 | Utility-first CSS |
| PostCSS | 8.4.32 | CSS processing |
| Autoprefixer | 10.4.16 | CSS vendor prefixes |
| ESLint | 8.55.0 | Code linting |

### Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 20+ | Runtime environment |
| Express | 4.21.2 | Web framework |
| TypeScript | 5.7.2 | Type safety |
| Anthropic SDK | 0.32.1 | Claude API client |
| Helmet | 8.0.0 | Security headers |
| CORS | 2.8.5 | Cross-origin requests |
| Morgan | 1.10.0 | HTTP logging |
| Zod | 3.24.1 | Schema validation |
| dotenv | 16.4.5 | Environment variables |

### DevOps Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| Docker | Latest | Containerization |
| Docker Compose | 3.9 | Multi-container orchestration |
| nginx | Alpine | Reverse proxy & static server |
| PostgreSQL | 16-alpine | Database (future) |

## Frontend Architecture

### Component Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx       # App header with branding & theme toggle
│   ├── PromptInput.tsx  # Controlled textarea for original prompt
│   ├── OptimizedOutput.tsx  # Display area with copy functionality
│   ├── SubmitButton.tsx     # Optimized submit button with loading
│   ├── LoadingSpinner.tsx   # SVG loading animation
│   └── index.ts         # Barrel export
│
├── context/             # React context providers
│   └── ThemeContext.tsx # Theme state management
│
├── hooks/               # Custom React hooks
│   └── useLocalStorage.ts   # Persistent storage hook
│
├── services/            # External service integration
│   └── api.ts           # Backend API client
│
├── styles/              # Global styles
│   └── index.css        # Tailwind imports + custom CSS
│
├── types/               # TypeScript definitions
│   └── index.ts         # Shared type definitions
│
├── App.tsx              # Root component
├── main.tsx             # Application entry point
└── vite-env.d.ts        # Vite type declarations
```

### Key Components

#### Header Component
**File**: `src/components/Header.tsx`

- Displays application title
- Integrates theme toggle button
- Uses `useTheme` hook for theme state
- Responsive design with Tailwind

**Props**: None (uses context)

#### PromptInput Component
**File**: `src/components/PromptInput.tsx`

```typescript
interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}
```

- Controlled textarea component
- Character counter with visual feedback
- Auto-resize functionality
- Disabled state during API calls

#### OptimizedOutput Component
**File**: `src/components/OptimizedOutput.tsx`

```typescript
interface OptimizedOutputProps {
  value: string;
  isLoading: boolean;
}
```

- Read-only display area
- Copy to clipboard functionality
- Loading state with skeleton
- Empty state with instructions

#### SubmitButton Component
**File**: `src/components/SubmitButton.tsx`

```typescript
interface SubmitButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}
```

- Primary action button
- Loading spinner integration
- Disabled state management
- Accessibility features

### Context & State Management

#### ThemeContext
**File**: `src/context/ThemeContext.tsx`

**State Management**:
- Stores theme: `'light' | 'dark'`
- Persists to localStorage
- Respects system preferences
- Provides `toggleTheme()` function

**Implementation**:
```typescript
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    if (savedTheme) return savedTheme;

    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // ...
}
```

### Services Layer

#### API Service
**File**: `src/services/api.ts`

**Purpose**: Centralized API communication

**Methods**:

```typescript
export async function optimizePrompt(prompt: string): Promise<OptimizeResponse>
```

**Features**:
- Type-safe request/response
- Error handling & formatting
- Connection error detection
- JSON parsing with fallback

## Backend Architecture

### Project Structure

```
src/
├── routes/              # Express route handlers
│   └── optimize.ts      # POST /api/optimize
│
├── services/            # Business logic
│   └── claudeService.ts # Claude API integration
│
├── middleware/          # Express middleware
│   ├── cors.ts          # CORS configuration
│   └── errorHandler.ts  # Error handling
│
├── config/              # Configuration
│   └── index.ts         # Environment config
│
├── types/               # TypeScript types
│   └── index.ts         # Shared interfaces
│
└── server.ts            # Application entry point
```

### Middleware Stack

```typescript
// Security
app.use(helmet());

// CORS
app.use(corsMiddleware);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging
app.use(morgan('dev')); // or 'combined' in production

// Routes
app.use('/api/optimize', optimizeRouter);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);
```

### Route Handlers

#### Optimize Route
**File**: `src/routes/optimize.ts`

**Endpoint**: `POST /api/optimize`

**Validation Schema** (Zod):
```typescript
const optimizeRequestSchema = z.object({
  prompt: z.string().min(1, 'Prompt is required').max(10000, 'Prompt is too long'),
  context: z.string().max(5000, 'Context is too long').optional(),
});
```

**Flow**:
1. Validate request body with Zod
2. Extract prompt and optional context
3. Call ClaudeService.optimizePrompt()
4. Format and return response
5. Log request metrics

### Services

#### ClaudeService
**File**: `src/services/claudeService.ts`

**Class**: `ClaudeService`

**Configuration**:
```typescript
private client: Anthropic;
private readonly model = 'claude-sonnet-4-5-20250929';
private readonly maxTokens = 4096;
```

**Methods**:

1. **optimizePrompt(userPrompt, context?)**
   - Validates input
   - Constructs API request
   - Calls Claude API
   - Parses JSON response
   - Handles errors

2. **healthCheck()**
   - Verifies API connectivity
   - Returns boolean status

**System Prompt**:
```typescript
private readonly systemPrompt = `You are an expert prompt engineer...`;
```

See full system prompt in `claudeService.ts` for details.

### Error Handling

#### AppError Class
**File**: `src/middleware/errorHandler.ts`

```typescript
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
  }
}
```

**Usage**:
```typescript
throw new AppError(400, 'Invalid input');
throw new AppError(500, 'Server error');
```

#### Error Handler Middleware

**Features**:
- Catches all errors
- Logs appropriately (console.error for 5xx, console.warn for 4xx)
- Returns consistent JSON response
- Handles operational vs programming errors

**Response Format**:
```typescript
interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
}
```

### Configuration Management

#### Config Module
**File**: `src/config/index.ts`

```typescript
export const config = {
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  anthropicApiKey: process.env.ANTHROPIC_API_KEY || '',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
};
```

**Validation**: Ensures required variables are present

## API Documentation

### Base URL

- Development: `http://localhost:3001`
- Production: `https://your-domain.com`

### Endpoints

#### 1. Health Check

```http
GET /api/health
```

**Description**: Check API health status

**Response** (200 OK):
```json
{
  "status": "healthy",
  "timestamp": "2026-02-01T10:00:00.000Z",
  "service": "Prompt Optimization API",
  "version": "1.0.0"
}
```

#### 2. Optimize Prompt

```http
POST /api/optimize
Content-Type: application/json
```

**Request Body**:
```json
{
  "prompt": "string (1-10000 chars, required)",
  "context": "string (0-5000 chars, optional)"
}
```

**Example Request**:
```json
{
  "prompt": "write a story",
  "context": "for children ages 5-7"
}
```

**Success Response** (200 OK):
```json
{
  "originalPrompt": "write a story",
  "optimizedPrompt": "Write a charming, age-appropriate story for children ages 5-7...",
  "improvements": [
    "Added specific target audience (children ages 5-7)",
    "Included structure requirements (beginning, middle, end)",
    "Specified tone (gentle, positive, educational)",
    "Added length guideline (short, 200-300 words)",
    "Requested simple vocabulary appropriate for early readers"
  ]
}
```

**Error Responses**:

**400 Bad Request** - Invalid input:
```json
{
  "error": "ValidationError",
  "message": "Prompt is required",
  "statusCode": 400,
  "timestamp": "2026-02-01T10:00:00.000Z"
}
```

**429 Too Many Requests** - Rate limit:
```json
{
  "error": "RateLimitError",
  "message": "Rate limit exceeded. Please try again later.",
  "statusCode": 429,
  "timestamp": "2026-02-01T10:00:00.000Z"
}
```

**500 Internal Server Error** - Server error:
```json
{
  "error": "InternalServerError",
  "message": "An unexpected error occurred during optimization",
  "statusCode": 500,
  "timestamp": "2026-02-01T10:00:00.000Z"
}
```

### Rate Limiting

Currently not implemented. Recommended for production:
- 100 requests per 15 minutes per IP
- Implement with `express-rate-limit`

## Claude API Integration

### Configuration

**Model**: `claude-sonnet-4-5-20250929` (Claude Sonnet 4.5)
**Max Tokens**: 4096
**Temperature**: 0.7

### System Prompt

The system prompt instructs Claude to act as a prompt engineering expert. Key requirements:

1. Enhance clarity and remove ambiguity
2. Add specific details and context
3. Structure prompts logically
4. Include relevant constraints
5. Use clear instructions and formatting
6. Ensure conciseness yet comprehensiveness
7. Apply prompt engineering best practices

### Response Format

Claude returns structured JSON:

```json
{
  "optimizedPrompt": "The improved prompt",
  "improvements": ["List", "of", "improvements"],
  "reasoning": "Explanation of strategy"
}
```

### Error Handling

**Anthropic API Errors**:
- `401`: Invalid API key → 500 to client
- `429`: Rate limit → 429 to client
- Other: Generic 500 error

**Response Parsing**:
- Strips markdown code blocks (```json)
- Validates JSON structure
- Ensures required fields exist

### Best Practices

1. **Timeout Handling**: Set reasonable timeout (30s)
2. **Retry Logic**: Implement exponential backoff (future)
3. **Caching**: Cache similar prompts (future)
4. **Monitoring**: Log token usage and costs
5. **Fallbacks**: Graceful degradation if API unavailable

## Theme System

### Implementation Overview

The theme system supports light and dark modes with:
- System preference detection
- Manual toggle
- LocalStorage persistence
- Smooth transitions

### ThemeContext

**Location**: `frontend/src/context/ThemeContext.tsx`

**Features**:
1. Detects system preference via `matchMedia`
2. Reads saved theme from localStorage
3. Applies theme to `<html>` element via `dark` class
4. Provides `toggleTheme()` function

### Tailwind Configuration

**File**: `frontend/tailwind.config.js`

```javascript
module.exports = {
  darkMode: 'class', // Uses .dark class
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Usage in Components

```tsx
import { useTheme } from '../context/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="bg-white dark:bg-gray-900">
      <button onClick={toggleTheme}>
        Toggle to {theme === 'light' ? 'dark' : 'light'}
      </button>
    </div>
  );
}
```

### Color Palette

**Light Mode**:
- Background: `bg-gray-50`
- Text: `text-gray-900`
- Cards: `bg-white`
- Borders: `border-gray-200`

**Dark Mode**:
- Background: `bg-gray-900`
- Text: `text-gray-100`
- Cards: `bg-gray-800`
- Borders: `border-gray-700`

## Docker Configuration

### Development Configuration

**File**: `docker-compose.dev.yml`

**Services**:
1. **frontend** (port 5173)
   - Image: `node:20-alpine`
   - Command: `npm run dev`
   - Volume mounts for hot reload
   - Vite dev server

2. **backend** (port 3001)
   - Image: `node:20-alpine`
   - Command: `npm run dev`
   - Volume mounts for hot reload
   - ts-node-dev for TypeScript

3. **database** (port 5432)
   - Image: `postgres:16-alpine`
   - Development database
   - Exposed port for debugging

**Features**:
- Live code reload
- Debug-friendly
- Fast startup
- Exposed ports

### Production Configuration

**File**: `docker-compose.yml`

**Services**:
1. **frontend** (port 80)
   - Multi-stage Dockerfile
   - nginx reverse proxy
   - Optimized static assets
   - Health checks

2. **backend** (port 3001)
   - Multi-stage Dockerfile
   - Compiled TypeScript
   - Production dependencies only
   - Health checks

3. **database** (internal only)
   - PostgreSQL 16
   - Persistent volumes
   - No exposed ports
   - Health checks

**Features**:
- Multi-stage builds
- Minimal image sizes
- Health monitoring
- Automatic restarts
- Centralized logging

### Frontend Dockerfile

**Multi-stage build**:

```dockerfile
# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Backend Dockerfile

**Multi-stage build**:

```dockerfile
# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Run
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
EXPOSE 3001
CMD ["node", "dist/server.js"]
```

### nginx Configuration

**File**: `frontend/nginx.conf`

**Features**:
- SPA routing support
- Gzip compression
- Security headers
- Reverse proxy for API

```nginx
server {
    listen 80;
    server_name localhost;

    root /usr/share/nginx/html;
    index index.html;

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://backend:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Gzip
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;
}
```

## Environment Variables

### Backend Variables

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `ANTHROPIC_API_KEY` | string | (required) | Your Anthropic API key |
| `NODE_ENV` | string | `development` | Environment mode |
| `PORT` | number | `3001` | Server port |
| `CORS_ORIGIN` | string | `http://localhost:5173` | Allowed CORS origin |
| `DATABASE_URL` | string | - | PostgreSQL connection string (future) |
| `DB_PASSWORD` | string | `postgres` | Database password |

### Frontend Variables

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `VITE_API_URL` | string | `http://localhost:3001` | Backend API base URL |

### Docker Variables

Passed via `docker-compose.yml`:

```yaml
environment:
  - NODE_ENV=production
  - PORT=3001
  - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
```

Loaded from `.env` file in project root.

## Security Considerations

### API Key Protection

- Never commit `.env` files
- Use `.env.example` as template
- Validate API key presence on startup
- Rotate keys regularly

### CORS Configuration

```typescript
const corsOptions = {
  origin: config.corsOrigin,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 86400 // 24 hours
};
```

### Helmet Security Headers

```typescript
app.use(helmet());
```

**Enables**:
- Content Security Policy
- X-DNS-Prefetch-Control
- X-Frame-Options
- X-Content-Type-Options
- Strict-Transport-Security
- X-XSS-Protection

### Input Validation

**Backend** (Zod):
```typescript
const optimizeRequestSchema = z.object({
  prompt: z.string().min(1).max(10000),
  context: z.string().max(5000).optional(),
});
```

**Frontend**:
- Client-side length checks
- Trim whitespace
- XSS prevention (React escapes by default)

### Rate Limiting (Recommended)

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests, please try again later.'
});

app.use('/api/', limiter);
```

### HTTPS in Production

- Use Let's Encrypt for free SSL
- Configure nginx for HTTPS
- Redirect HTTP to HTTPS
- Enable HSTS header

## Performance Optimizations

### Frontend

1. **Code Splitting**:
   - Vite automatic chunking
   - Lazy loading for routes (future)

2. **Bundle Optimization**:
   - Tree shaking
   - Minification
   - Source maps in dev only

3. **Asset Optimization**:
   - Gzip compression
   - Cache headers
   - CDN for static assets (future)

4. **React Optimizations**:
   - useMemo for expensive calculations
   - useCallback for event handlers
   - React.memo for pure components

### Backend

1. **Response Compression**:
   ```typescript
   import compression from 'compression';
   app.use(compression());
   ```

2. **Connection Pooling**:
   - Reuse HTTP connections
   - Database connection pool (future)

3. **Caching**:
   - Cache similar prompts
   - Redis for session storage (future)

4. **Async Processing**:
   - All I/O operations async
   - Non-blocking event loop

### Docker

1. **Multi-stage Builds**:
   - Smaller final images
   - No dev dependencies

2. **Layer Caching**:
   - Copy package.json first
   - Install before copying source

3. **Alpine Images**:
   - Minimal base images
   - Faster pulls

## Troubleshooting Guide

### Common Issues

#### 1. "Unable to connect to server"

**Symptoms**: Frontend shows connection error

**Solutions**:
- Verify backend is running on port 3001
- Check `VITE_API_URL` in `.env`
- Ensure CORS is configured correctly
- Check firewall settings

**Debug**:
```bash
curl http://localhost:3001/api/health
```

#### 2. "Invalid API key configuration"

**Symptoms**: 500 error on optimization

**Solutions**:
- Verify `ANTHROPIC_API_KEY` in `.env`
- Check key is valid on console.anthropic.com
- Ensure `.env` is loaded (restart backend)

**Debug**:
```bash
echo $ANTHROPIC_API_KEY
```

#### 3. Docker containers won't start

**Symptoms**: `docker-compose up` fails

**Solutions**:
- Ensure Docker Desktop is running
- Check port conflicts (3001, 5173, 5432, 80)
- Verify `.env` file exists
- Check Docker logs

**Debug**:
```bash
docker-compose logs -f
docker ps -a
```

#### 4. Hot reload not working

**Symptoms**: Code changes not reflected

**Solutions**:
- Restart dev server
- Check volume mounts in docker-compose.dev.yml
- Ensure file watcher limits (Linux)

**Debug**:
```bash
# Increase file watchers (Linux)
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

#### 5. Theme not persisting

**Symptoms**: Theme resets on page reload

**Solutions**:
- Check browser localStorage
- Verify ThemeContext is mounted
- Check browser console for errors

**Debug**:
```javascript
// In browser console
localStorage.getItem('theme')
```

### Logging

**Backend Logs**:
```bash
# Development
npm run dev

# Docker
docker-compose logs -f backend
```

**Frontend Logs**:
- Browser DevTools Console
- Network tab for API calls

### Health Checks

```bash
# Backend health
curl http://localhost:3001/api/health

# Frontend (production)
curl http://localhost/health
```

## Development Workflow

### Local Development

1. **Setup**:
   ```bash
   # Install dependencies
   cd frontend && npm install
   cd ../backend && npm install

   # Configure environment
   cp .env.example .env
   # Edit .env with your API key
   ```

2. **Run**:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev

   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

3. **Develop**:
   - Edit files in `src/`
   - Changes auto-reload
   - Check console for errors

### Docker Development

1. **Start**:
   ```bash
   docker-compose -f docker-compose.dev.yml up
   ```

2. **Develop**:
   - Edit files locally
   - Changes sync to containers
   - Auto-reload enabled

3. **Stop**:
   ```bash
   docker-compose -f docker-compose.dev.yml down
   ```

### Code Quality

1. **Linting**:
   ```bash
   # Frontend
   cd frontend
   npm run lint

   # Backend
   cd backend
   npx eslint src/**/*.ts
   ```

2. **Type Checking**:
   ```bash
   # Frontend
   npx tsc --noEmit

   # Backend
   npx tsc --noEmit
   ```

3. **Formatting** (recommended):
   ```bash
   npx prettier --write "src/**/*.{ts,tsx}"
   ```

### Git Workflow

1. **Branch Strategy**:
   - `main`: Production-ready code
   - `develop`: Development branch
   - `feature/*`: New features
   - `fix/*`: Bug fixes

2. **Commit Convention**:
   ```
   type(scope): message

   Types: feat, fix, docs, style, refactor, test, chore
   ```

3. **Pull Requests**:
   - Write clear descriptions
   - Include screenshots for UI changes
   - Ensure tests pass
   - Request code review

## Testing Strategy

### Current State

Testing infrastructure not yet implemented.

### Recommended Approach

#### Frontend Testing

**Unit Tests** (Vitest):
```typescript
// src/components/__tests__/PromptInput.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import PromptInput from '../PromptInput';

test('renders textarea', () => {
  render(<PromptInput value="" onChange={() => {}} />);
  expect(screen.getByRole('textbox')).toBeInTheDocument();
});

test('calls onChange when typing', () => {
  const handleChange = vi.fn();
  render(<PromptInput value="" onChange={handleChange} />);

  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: 'test' }
  });

  expect(handleChange).toHaveBeenCalledWith('test');
});
```

**Integration Tests** (Cypress):
```typescript
// cypress/e2e/optimization.cy.ts
describe('Prompt Optimization', () => {
  it('optimizes a prompt', () => {
    cy.visit('/');
    cy.get('[data-testid="prompt-input"]').type('write a story');
    cy.get('[data-testid="submit-button"]').click();
    cy.get('[data-testid="optimized-output"]').should('not.be.empty');
  });
});
```

#### Backend Testing

**Unit Tests** (Jest):
```typescript
// src/services/__tests__/claudeService.test.ts
import { claudeService } from '../claudeService';

describe('ClaudeService', () => {
  test('optimizePrompt returns valid result', async () => {
    const result = await claudeService.optimizePrompt('test prompt');

    expect(result).toHaveProperty('optimizedPrompt');
    expect(result).toHaveProperty('improvements');
    expect(Array.isArray(result.improvements)).toBe(true);
  });

  test('throws error for empty prompt', async () => {
    await expect(
      claudeService.optimizePrompt('')
    ).rejects.toThrow('Prompt cannot be empty');
  });
});
```

**Integration Tests**:
```typescript
// src/routes/__tests__/optimize.test.ts
import request from 'supertest';
import app from '../../server';

describe('POST /api/optimize', () => {
  test('returns optimized prompt', async () => {
    const response = await request(app)
      .post('/api/optimize')
      .send({ prompt: 'write a story' })
      .expect(200);

    expect(response.body).toHaveProperty('optimizedPrompt');
    expect(response.body).toHaveProperty('improvements');
  });

  test('returns 400 for empty prompt', async () => {
    const response = await request(app)
      .post('/api/optimize')
      .send({ prompt: '' })
      .expect(400);

    expect(response.body).toHaveProperty('error');
  });
});
```

### Test Coverage Goals

- Unit Tests: 80%+ coverage
- Integration Tests: Critical paths
- E2E Tests: Main user flows

---

**Document Version**: 1.0.0
**Last Updated**: 2026-02-01
**Maintained By**: Development Team
