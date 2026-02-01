# Docker Configuration Guide - Prompt Optimization Webpage

This document provides comprehensive instructions for building, running, and managing the Prompt Optimization Webpage application using Docker and Docker Compose.

## Project Overview

The Prompt Optimization Webpage consists of three main components:

1. **Frontend**: React/Vite SPA running on port 5173 (development) or 80 (production)
2. **Backend**: Node.js/Express API running on port 3001
3. **Database**: PostgreSQL database running on port 5432 (optional for development)

## Prerequisites

- Docker Desktop for Windows (or Docker Engine on Linux/Mac)
- Docker Compose (included with Docker Desktop)
- At least 2GB RAM allocated to Docker
- ANTHROPIC_API_KEY environment variable set up

## Quick Start - Development

### 1. Set Up Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your ANTHROPIC_API_KEY
# Windows: notepad .env
# Linux/Mac: vim .env
```

### 2. Start Development Services

```bash
# Start all services with hot reloading
docker-compose -f docker-compose.dev.yml up

# Or run in background
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose -f docker-compose.dev.yml logs -f

# Stop services
docker-compose -f docker-compose.dev.yml down
```

### 3. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- Database: localhost:5432 (PostgreSQL)

### Key Development Features

- **Hot Reloading**: Code changes automatically reflect without container restart
- **Volume Mounts**: Frontend and backend source directories are mounted
- **Node Modules**: Shared node_modules to avoid reinstallation
- **Full Debugging**: Direct access to logs and container shells

## Production Deployment

### 1. Build Production Images

```bash
# Build all services
docker-compose build

# Or build specific service
docker-compose build frontend
docker-compose build backend
```

### 2. Set Up Production Environment

```bash
# Create .env with production variables
cp .env.example .env

# Edit .env with production values
# Add ANTHROPIC_API_KEY and DB_PASSWORD
```

### 3. Start Production Services

```bash
# Start all services
docker-compose up -d

# View status
docker-compose ps

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

### 4. Access the Application

- Frontend: http://localhost (port 80)
- Backend API: http://localhost:3001
- Database: localhost:5432

## Docker Compose Services

### Frontend Service

**Image**: Custom multi-stage build
**Dockerfile**: `./frontend/Dockerfile`
**Port**: 80 (production) or 5173 (development)

**Production Features**:
- Multi-stage build for optimized image size
- Nginx web server with SPA routing
- Gzip compression enabled
- Static asset caching
- Health checks
- Security headers

**Development Features**:
- Vite development server with hot module reloading
- Volume mount for source code
- Direct access to console output

### Backend Service

**Image**: Custom Node.js build with TypeScript compilation
**Dockerfile**: `./backend/Dockerfile`
**Port**: 3001

**Production Features**:
- Multi-stage build for minimal runtime image
- Non-root user (nodejs:1001) for security
- Graceful shutdown handling with dumb-init
- Production dependencies only
- Health checks
- Structured logging

**Development Features**:
- ts-node-dev for TypeScript hot reloading
- All dependencies installed
- Volume mount for source code

### Database Service

**Image**: postgres:16-alpine (optional, included in compose files)
**Port**: 5432

**Features**:
- PostgreSQL 16 Alpine (lightweight)
- Volume persistence
- Health checks
- Configurable credentials

## Configuration Files

### frontend/Dockerfile

Multi-stage Dockerfile with:
- **Stage 1**: Builds Vite application using Node.js 20 Alpine
- **Stage 2**: Serves with Nginx Alpine
- Optimized for minimal final image size

Key features:
- Alpine-based images for small footprint
- Security headers configured
- Health checks
- Non-root user support

### frontend/nginx.conf

Nginx configuration for production serving:
- SPA routing (fallback to index.html)
- Gzip compression
- Static asset caching with versioning
- Security headers (X-Frame-Options, X-Content-Type-Options, CSP)
- Health check endpoint

### backend/Dockerfile

Multi-stage TypeScript build:
- **Stage 1**: Compiles TypeScript to JavaScript
- **Stage 2**: Runtime with production dependencies
- Non-root user for security
- Dumb-init for proper signal handling

### docker-compose.yml (Production)

Key configurations:
- Frontend service with 80:80 port mapping
- Backend service with 3001:3001 port mapping
- PostgreSQL database with volume persistence
- Environment variables from .env
- Health checks for all services
- Service dependencies
- Logging configuration
- Restart policies
- Custom bridge network

### docker-compose.dev.yml (Development)

Key configurations:
- Node.js 20 image for direct development
- npm run dev commands
- Volume mounts for hot reloading
- Exposed ports for all services
- Database service with development configuration
- Stdin/tty for interactive debugging

### .dockerignore Files

Located in frontend and backend directories:
- Excludes node_modules, dist, build artifacts
- Excludes environment files and secrets
- Excludes development files
- Reduces build context size

## Common Commands

### Development

```bash
# Start all services
docker-compose -f docker-compose.dev.yml up

# Start in background
docker-compose -f docker-compose.dev.yml up -d

# View logs for specific service
docker-compose -f docker-compose.dev.yml logs -f frontend
docker-compose -f docker-compose.dev.yml logs -f backend

# Stop all services
docker-compose -f docker-compose.dev.yml down

# Remove all containers, networks, and volumes
docker-compose -f docker-compose.dev.yml down -v

# Access container shell
docker-compose -f docker-compose.dev.yml exec frontend sh
docker-compose -f docker-compose.dev.yml exec backend sh
```

### Production

```bash
# Build production images
docker-compose build

# Start production services
docker-compose up -d

# View service status
docker-compose ps

# View logs
docker-compose logs -f

# Stop services gracefully
docker-compose stop

# Stop and remove containers
docker-compose down

# View resource usage
docker stats

# Restart a service
docker-compose restart backend
```

### Database Operations

```bash
# Connect to PostgreSQL directly
docker-compose exec database psql -U app_user -d prompt_optimizer

# Run migrations (if applicable)
docker-compose exec backend npm run migrate

# Backup database
docker-compose exec database pg_dump -U app_user prompt_optimizer > backup.sql

# Restore database
docker-compose exec -T database psql -U app_user prompt_optimizer < backup.sql
```

## Environment Variables

### Required Variables

- **ANTHROPIC_API_KEY**: Your Anthropic API key for Claude integration

### Optional Variables

- **DB_PASSWORD**: PostgreSQL password (default: postgres)
- **NODE_ENV**: Set to 'production' for production builds
- **VITE_API_URL**: Frontend API endpoint URL
- **DATABASE_URL**: Connection string for database

### Setting Environment Variables

For Docker Compose, create a `.env` file in the project root:

```bash
ANTHROPIC_API_KEY=sk-ant-xxxxx
DB_PASSWORD=secure_password_123
NODE_ENV=production
```

The `.env` file is automatically loaded by Docker Compose.

## Health Checks

All services include health checks:

### Frontend Health Check
- Endpoint: `http://localhost/health`
- Interval: 30 seconds
- Timeout: 10 seconds
- Retries: 3

### Backend Health Check
- Endpoint: `http://localhost:3001/health`
- Interval: 30 seconds
- Timeout: 10 seconds
- Retries: 3

### Database Health Check
- Command: `pg_isready -U app_user -d prompt_optimizer`
- Interval: 10 seconds
- Timeout: 5 seconds
- Retries: 5

Check health status:
```bash
docker-compose ps  # Shows health status
```

## Networking

### Bridge Network

All services communicate over a custom bridge network (`prompt-network`):

- **Frontend** to **Backend**: `http://backend:3001`
- **Backend** to **Database**: `postgresql://app_user:password@database:5432/prompt_optimizer`

Services are discoverable by their container names on this network.

## Volumes

### Production
- `postgres_data`: Persistent PostgreSQL database storage

### Development
- `postgres_dev_data`: Development database storage
- Source code directories: Volume mounts for hot reloading

## Logging

All services produce structured logs:

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend

# Last 100 lines
docker-compose logs --tail=100 frontend

# With timestamps
docker-compose logs -f -t backend
```

### Log Rotation (Production)

Configured in docker-compose.yml:
- Max file size: 10MB
- Max number of files: 3
- Old logs are automatically rotated

## Performance Optimization

### Docker Desktop for Windows

1. **Allocate Resources**:
   - Settings > Resources > CPUs: 4+
   - Settings > Resources > Memory: 4GB+
   - Settings > Resources > Disk image size: 64GB+

2. **File Sharing**:
   - Settings > Resources > File Sharing
   - Ensure project directory is shared

3. **WSL 2 Backend** (recommended):
   - Settings > General > Use the new WSL 2 based engine
   - Provides better performance and compatibility

### Build Optimization

1. **Use Alpine Images**: Smaller, faster builds
2. **Multi-Stage Builds**: Reduces final image size
3. **Docker BuildKit**: Enable for faster builds:
   ```bash
   DOCKER_BUILDKIT=1 docker-compose build
   ```

## Troubleshooting

### Frontend Not Loading

```bash
# Check frontend logs
docker-compose logs -f frontend

# Check health status
docker-compose ps

# Verify Nginx is running
docker-compose exec frontend nginx -t

# Check if port 80 is available
netstat -an | grep :80  # On Windows PowerShell
```

### Backend API Connection Issues

```bash
# Check backend logs
docker-compose logs -f backend

# Test backend health endpoint
curl http://localhost:3001/health

# Check backend is running
docker-compose exec backend ps aux
```

### Database Connection Issues

```bash
# Check database logs
docker-compose logs -f database

# Test database connection
docker-compose exec backend psql -h database -U app_user -d prompt_optimizer

# Check database is running
docker-compose ps database
```

### High Memory Usage

```bash
# Check resource usage
docker stats

# Reduce allocated memory in Docker Desktop settings
# Or rebuild with optimization flags
docker-compose build --progress=plain
```

### Port Already in Use

```bash
# Check what's using the port
netstat -ano | findstr :80      # Windows
lsof -i :80                      # Linux/Mac

# Use different ports in docker-compose.yml
# Change ports: "8080:80" instead of "80:80"
```

## Security Best Practices

1. **Secrets Management**:
   - Never commit `.env` file
   - Use `.env.example` as template
   - Store secrets in environment variables

2. **Image Security**:
   - Non-root users in containers
   - Alpine images for minimal attack surface
   - Regular image updates

3. **Network Security**:
   - Services communicate over bridge network
   - Use environment variable for API keys
   - Restrict external access as needed

4. **Data Security**:
   - PostgreSQL credentials in environment
   - Regular backups of database volumes
   - Encrypted connections for sensitive data

## Deployment Checklist

Before deploying to production:

- [ ] All environment variables are set correctly
- [ ] Database credentials are secure
- [ ] ANTHROPIC_API_KEY is set
- [ ] Health checks are passing
- [ ] Logs are monitored and rotated
- [ ] Volumes are backed up
- [ ] Resource limits are configured
- [ ] Security headers are in place
- [ ] HTTPS/TLS is configured (if applicable)
- [ ] Monitoring and alerting are in place

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [Vite Documentation](https://vitejs.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## Support

For issues or questions:
1. Check logs: `docker-compose logs -f`
2. Review this guide's troubleshooting section
3. Check service health: `docker-compose ps`
4. Verify environment variables are set correctly
