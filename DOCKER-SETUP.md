# Docker Setup Guide - Quick Reference

## Files Created

This section summarizes all Docker configuration files created for the Prompt Optimization Webpage.

### Project Root Files

```
d:\Projects\Promt Optimization Webpage\
├── docker-compose.yml          # Production Docker Compose configuration
├── docker-compose.dev.yml      # Development Docker Compose configuration
├── docker-start.ps1            # PowerShell script for managing Docker
├── docker-start.bat            # Batch script for managing Docker
├── .env.example                # Environment variables template
├── DOCKER.md                   # Comprehensive Docker documentation
├── DOCKER-WINDOWS.md           # Windows-specific Docker guide
└── DOCKER-SETUP.md             # This file
```

### Frontend Files

```
d:\Projects\Promt Optimization Webpage\frontend\
├── Dockerfile                  # Multi-stage production build
├── nginx.conf                  # Nginx configuration for SPA serving
└── .dockerignore              # Files to exclude from Docker build
```

### Backend Files

```
d:\Projects\Promt Optimization Webpage\backend\
├── Dockerfile                  # Multi-stage TypeScript build
└── .dockerignore              # Files to exclude from Docker build
```

## Quick Start (3 Steps)

### Step 1: Set Up Environment

```powershell
# Copy environment template
copy .env.example .env

# Edit .env with your ANTHROPIC_API_KEY
# Open in your editor of choice
```

### Step 2: Start Services

**Option A: Development (Recommended)**
```powershell
# PowerShell: Interactive with logs
.\docker-start.ps1 dev

# Or in background
.\docker-start.ps1 dev-bg

# Or direct Docker Compose
docker-compose -f docker-compose.dev.yml up
```

**Option B: Production**
```powershell
.\docker-start.ps1 prod

# Or direct
docker-compose build
docker-compose up -d
```

### Step 3: Access Application

- **Frontend**: http://localhost:5173 (dev) or http://localhost (prod)
- **Backend**: http://localhost:3001
- **Database**: localhost:5432

## File Descriptions

### docker-compose.yml (Production)

**Purpose**: Production-ready configuration with optimized images and health checks

**Services**:
- **frontend**: Nginx-based production build on port 80
- **backend**: Node.js runtime on port 3001
- **database**: PostgreSQL 16 on port 5432 (optional)

**Features**:
- Multi-stage builds for minimal image sizes
- Health checks for all services
- Service dependencies
- Environment variables from .env
- Volume persistence for database
- Structured logging with rotation
- Custom bridge network for inter-service communication

### docker-compose.dev.yml (Development)

**Purpose**: Development configuration with hot reloading and direct access to source code

**Services**:
- **frontend**: Vite dev server on port 5173
- **backend**: ts-node-dev on port 3001
- **database**: PostgreSQL 16 on port 5432

**Features**:
- Volume mounts for source code
- npm run dev commands for hot reloading
- Full access to container logs
- Interactive shell access
- Development environment variables

### frontend/Dockerfile

**Multi-stage build**:
- **Stage 1 (builder)**: Node.js 20 Alpine
  - Installs dependencies
  - Builds Vite application
  - Outputs to /app/dist

- **Stage 2 (runtime)**: Nginx Alpine
  - Copies built application
  - Configures for SPA routing
  - Non-root user for security
  - Exposes port 80

**Optimization Features**:
- Alpine base images (small size)
- Multi-stage to eliminate build dependencies
- Health checks
- Security headers in Nginx config

### frontend/nginx.conf

**Purpose**: Web server configuration for production SPA serving

**Key Features**:
- SPA routing: All requests fallback to index.html
- Gzip compression for assets
- Smart caching:
  - Cache-bust: JS/CSS files cached 1 year with immutable flag
  - HTML: Not cached, always revalidate
  - Assets: Images and fonts cached 1 year
- Security headers:
  - X-Frame-Options: SAMEORIGIN
  - X-Content-Type-Options: nosniff
  - X-XSS-Protection: enabled
  - Referrer-Policy: no-referrer-when-downgrade
- Health check endpoint at /health
- Compression for JS and CSS

### frontend/.dockerignore

**Excludes from Docker build context**:
- node_modules (huge, reinstalled in container)
- dist/build artifacts
- .env files (security)
- Source files not needed for production
- Development tools and configs
- VCS and IDE files

### backend/Dockerfile

**Multi-stage build**:
- **Stage 1 (builder)**: Node.js 20 Alpine
  - Installs all dependencies (including dev)
  - Compiles TypeScript to JavaScript
  - Outputs to /app/dist

- **Stage 2 (runtime)**: Node.js 20 Alpine
  - Copies built application only
  - Installs production dependencies only
  - Non-root user (nodejs:1001)
  - dumb-init for graceful shutdown
  - Exposes port 3001

**Security Features**:
- Non-root user execution
- Minimal dependencies in production
- dumb-init for proper signal handling
- Health checks

### backend/.dockerignore

**Excludes from Docker build context**:
- node_modules
- dist/build artifacts
- .env and secret files
- Source TypeScript files (compiled version used)
- Development configs
- Coverage and test files

### .env.example

**Template for environment configuration**:

```env
ANTHROPIC_API_KEY=your_key_here
DB_PASSWORD=secure_password
VITE_API_URL=http://localhost:3001
NODE_ENV=development
```

**Usage**: Copy to `.env` and fill in your values

### docker-start.ps1 (PowerShell Script)

**Commands Available**:
- `dev`: Start development with logs
- `dev-bg`: Start development in background
- `prod`: Build and start production
- `stop`: Stop services (keep volumes)
- `down`: Stop and remove containers
- `restart`: Restart all services
- `logs`: View logs (all or specific service)
- `ps`: Show service status
- `shell`: Open container shell
- `build`: Build production images
- `clean`: Remove everything

**Example Usage**:
```powershell
.\docker-start.ps1 dev          # Development
.\docker-start.ps1 logs backend # View backend logs
.\docker-start.ps1 shell        # Backend shell
```

### docker-start.bat (Batch Script)

**Same commands as PowerShell** but for Command Prompt:

```batch
docker-start.bat dev
docker-start.bat logs
docker-start.bat shell
```

## Configuration Highlights

### Networking

All services communicate over custom bridge network `prompt-network`:
- Frontend to Backend: `http://backend:3001`
- Backend to Database: `postgresql://app_user:password@database:5432/prompt_optimizer`

### Health Checks

**Frontend** (Nginx):
- Endpoint: `http://localhost/health`
- Interval: 30 seconds
- Timeout: 10 seconds

**Backend** (Node.js):
- Endpoint: `http://localhost:3001/health`
- Interval: 30 seconds
- Timeout: 10 seconds

**Database** (PostgreSQL):
- Command: `pg_isready`
- Interval: 10 seconds
- Timeout: 5 seconds

### Environment Variables

**From .env file**:
- `ANTHROPIC_API_KEY`: Required for backend AI features
- `DB_PASSWORD`: PostgreSQL password for production
- `VITE_API_URL`: Frontend API endpoint
- `NODE_ENV`: Set to 'production' for prod builds

Variables are automatically loaded by Docker Compose from `.env` file.

### Volumes

**Production** (docker-compose.yml):
- `postgres_data`: Persistent PostgreSQL database storage

**Development** (docker-compose.dev.yml):
- `./frontend:/app`: Source code mount with hot reload
- `./backend:/app`: Source code mount with hot reload
- `postgres_dev_data`: Development database storage

## Security Best Practices Implemented

1. **Non-root Users**: Both frontend and backend run as non-root
2. **Minimal Images**: Alpine base images reduce attack surface
3. **Environment Secrets**: API keys in environment variables, not in code
4. **Security Headers**: Nginx configured with modern security headers
5. **Production Deps Only**: Backend runtime includes only production dependencies
6. **Signal Handling**: dumb-init ensures proper graceful shutdown
7. **Health Checks**: Detect unhealthy containers automatically

## Performance Optimizations

1. **Multi-stage Builds**: Remove build tools from final images
2. **Alpine Images**: Lightweight base images
3. **Gzip Compression**: Enabled for static assets
4. **Smart Caching**: Versioned assets cached 1 year, HTML not cached
5. **Volume Mounts**: Development uses bind mounts for hot reload
6. **BuildKit**: Enable with `DOCKER_BUILDKIT=1` for faster builds

## Troubleshooting Quick Links

### Services won't start
1. Check Docker Desktop is running
2. Verify .env file exists with ANTHROPIC_API_KEY
3. View logs: `.\docker-start.ps1 logs`
4. Check ports aren't in use: `netstat -ano | findstr :80`

### Hot reload not working
1. Ensure volume mounts are correct
2. Check file sharing enabled in Docker Desktop settings
3. Verify WSL 2 backend is enabled (Windows)
4. Restart Docker Compose

### Database connection fails
1. Check database service is healthy: `.\docker-start.ps1 ps`
2. Verify DATABASE_URL matches container configuration
3. Check database volume has data: `docker volume ls | grep postgres`

### Port conflicts
1. Find what's using the port: `netstat -ano | findstr :<port>`
2. Kill the process or change port in docker-compose.yml
3. Update frontend .env to match new backend port

## Next Steps

1. **Read Full Documentation**: See DOCKER.md for comprehensive guide
2. **Windows-Specific Help**: See DOCKER-WINDOWS.md for Windows setup
3. **Start Developing**: Run `.\docker-start.ps1 dev` to begin
4. **Check Health**: Run `.\docker-start.ps1 ps` to verify services
5. **View Logs**: Run `.\docker-start.ps1 logs` to debug issues

## File Locations Summary

| File | Location | Purpose |
|------|----------|---------|
| Dockerfile | frontend/ | Build React/Vite frontend |
| nginx.conf | frontend/ | Configure Nginx for SPA |
| Dockerfile | backend/ | Build Node.js/Express backend |
| docker-compose.yml | root/ | Production services |
| docker-compose.dev.yml | root/ | Development services |
| .env.example | root/ | Environment template |
| docker-start.ps1 | root/ | PowerShell helper script |
| docker-start.bat | root/ | Batch helper script |
| DOCKER.md | root/ | Full documentation |
| DOCKER-WINDOWS.md | root/ | Windows guide |
| DOCKER-SETUP.md | root/ | This file |

## Key Concepts

### Multi-Stage Build
Builds are done in multiple stages to reduce final image size:
- Build stage: Includes all tools and dependencies
- Final stage: Only includes runtime files needed

### SPA Routing
All requests to frontend go to index.html, letting React handle routing client-side.

### Health Checks
Docker monitors container health and can restart unhealthy containers automatically.

### Volume Mounts
Development binds source directories for instant code changes without rebuilds.

### Environment Variables
Configuration passed to containers via .env file, never hardcoded.

## Getting Started

**Right now, you should**:

1. Create `.env` file: `copy .env.example .env`
2. Edit `.env` and add your ANTHROPIC_API_KEY
3. Start development: `.\docker-start.ps1 dev`
4. Visit http://localhost:5173 in your browser
5. Make changes to code and see them instantly

That's it! The application is now running in Docker with hot reloading.
