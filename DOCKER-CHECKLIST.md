# Docker Configuration Validation Checklist

This checklist verifies that all Docker configuration is properly set up and ready for use.

## Pre-Flight Checks

### Docker Installation

- [ ] Docker Desktop is installed
  ```powershell
  docker --version
  # Expected: Docker version X.X.X
  ```

- [ ] Docker Compose is installed
  ```powershell
  docker-compose --version
  # Expected: Docker Compose version X.X.X
  ```

- [ ] Docker daemon is running
  ```powershell
  docker ps
  # Expected: No error, shows header line
  ```

- [ ] Sufficient resources allocated
  - [ ] CPUs: 4 or more
  - [ ] Memory: 4GB minimum (8GB recommended)
  - [ ] Disk: 64GB minimum
  ```powershell
  docker system df
  # Check space usage
  ```

### File Structure

- [ ] All files exist:
  - [ ] frontend/Dockerfile
  - [ ] frontend/nginx.conf
  - [ ] frontend/.dockerignore
  - [ ] backend/Dockerfile
  - [ ] backend/.dockerignore
  - [ ] docker-compose.yml
  - [ ] docker-compose.dev.yml
  - [ ] docker-start.ps1
  - [ ] docker-start.bat
  - [ ] .env.example
  - [ ] .dockerignore
  - [ ] DOCKER.md
  - [ ] DOCKER-WINDOWS.md
  - [ ] DOCKER-SETUP.md

Verification command:
```powershell
# Should show all Docker files
Get-ChildItem -Path . -Filter "*docker*" -Recurse
Get-ChildItem -Path . -Filter ".env*" -Recurse
Get-ChildItem -Path . -Filter ".dockerignore" -Recurse
```

## Environment Setup

### .env Configuration

- [ ] .env file created (copy of .env.example)
  ```powershell
  copy .env.example .env
  ```

- [ ] .env file contains required variables:
  - [ ] `ANTHROPIC_API_KEY=sk-ant-xxx...`
  - [ ] `DB_PASSWORD=your_password` (for production)

- [ ] .env file is NOT committed to git
  ```powershell
  # Check .gitignore contains:
  # .env
  # .env.local
  ```

## Development Environment

### Start Development Services

- [ ] Start services with PowerShell script
  ```powershell
  .\docker-start.ps1 dev
  # Or
  docker-compose -f docker-compose.dev.yml up
  ```

- [ ] Wait for services to be healthy
  ```
  Expected output:
  - frontend: "listening on http://[::]:5173"
  - backend: "Server running on port 3001"
  - database: "database is ready to accept connections"
  ```

### Verify Development Services

- [ ] Frontend service is running
  ```powershell
  docker-compose -f docker-compose.dev.yml ps frontend
  # Expected: frontend Status "Up"

  # Visit http://localhost:5173 in browser
  # Expected: React/Vite development page loads
  ```

- [ ] Backend service is running
  ```powershell
  docker-compose -f docker-compose.dev.yml ps backend
  # Expected: backend Status "Up"

  # Test health endpoint:
  curl http://localhost:3001/health
  # Expected: 200 response
  ```

- [ ] Database service is running
  ```powershell
  docker-compose -f docker-compose.dev.yml ps database
  # Expected: database Status "Up"

  # Test connection:
  docker-compose -f docker-compose.dev.yml exec database psql -U app_user -d prompt_optimizer_dev -c "SELECT 1;"
  # Expected: 1 returned
  ```

### Verify Hot Reloading

- [ ] Frontend hot reload working
  - [ ] Edit `frontend/src/App.tsx`
  - [ ] Save the file
  - [ ] Browser auto-refreshes without full reload
  - [ ] No error messages in console

- [ ] Backend hot reload working
  - [ ] Edit `backend/src/server.ts`
  - [ ] Check logs: `docker-compose logs -f backend`
  - [ ] Should show recompilation
  - [ ] No error messages in logs

### Verify Networking

- [ ] Services can communicate
  ```powershell
  # Frontend can reach backend
  docker-compose -f docker-compose.dev.yml exec frontend wget -O- http://backend:3001/health
  # Expected: 200 response

  # Backend can reach database
  docker-compose -f docker-compose.dev.yml exec backend psql -h database -U app_user -d prompt_optimizer_dev -c "SELECT 1;"
  # Expected: 1 returned
  ```

- [ ] Services accessible from host
  ```powershell
  curl http://localhost:5173  # Frontend
  curl http://localhost:3001  # Backend
  curl http://localhost:5432  # Database (psql)
  ```

## Production Build & Test

### Build Production Images

- [ ] Build frontend image
  ```powershell
  docker-compose build frontend
  # Expected: Successfully tagged [project]-frontend:latest
  ```

- [ ] Build backend image
  ```powershell
  docker-compose build backend
  # Expected: Successfully tagged [project]-backend:latest
  ```

- [ ] Build all images
  ```powershell
  docker-compose build
  # Expected: All services build successfully
  ```

### Start Production Services

- [ ] Stop development services
  ```powershell
  docker-compose -f docker-compose.dev.yml down
  ```

- [ ] Update .env with production values
  - [ ] ANTHROPIC_API_KEY is set
  - [ ] DB_PASSWORD is secure

- [ ] Start production services
  ```powershell
  docker-compose up -d
  # Or
  .\docker-start.ps1 prod
  ```

- [ ] Wait for services to start
  ```powershell
  # Check status
  docker-compose ps
  # Expected: All services "Up" with "(healthy)" status

  # Wait up to 30 seconds for health checks to pass
  # Run again: docker-compose ps
  # Expected: All Status columns show "Up (healthy)"
  ```

### Verify Production Services

- [ ] Frontend service is healthy
  ```powershell
  docker-compose exec frontend wget -O- http://localhost/health
  # Expected: "healthy" response

  # Visit http://localhost in browser
  # Expected: Application loads (Nginx serving built React app)
  ```

- [ ] Backend service is healthy
  ```powershell
  curl http://localhost:3001/health
  # Expected: 200 response

  # Test API endpoint:
  curl http://localhost:3001/api/status
  # Expected: Valid API response
  ```

- [ ] Database service is healthy
  ```powershell
  docker-compose ps database
  # Expected: Status shows "(healthy)"

  # Test connection:
  docker-compose exec database psql -U app_user -d prompt_optimizer -c "SELECT 1;"
  # Expected: 1 returned
  ```

### Verify Production Features

- [ ] Nginx is serving static assets correctly
  ```powershell
  # Check SPA routing (any path should return index.html)
  curl -I http://localhost/any/path
  # Expected: 200 OK (not 404)
  ```

- [ ] Gzip compression is working
  ```powershell
  curl -I -H "Accept-Encoding: gzip" http://localhost
  # Expected: Content-Encoding: gzip header present
  ```

- [ ] Security headers are present
  ```powershell
  curl -I http://localhost
  # Expected: X-Frame-Options, X-Content-Type-Options, X-XSS-Protection headers
  ```

- [ ] Logging is configured
  ```powershell
  docker-compose logs | findstr backend
  # Expected: Structured logs from backend
  ```

## Docker Best Practices Verification

### Dockerfile Review

**Frontend Dockerfile**:
- [ ] Uses node:20-alpine for builder stage
- [ ] Uses nginx:alpine for runtime stage
- [ ] Multi-stage build present
- [ ] Non-root user configured
- [ ] Health check defined
- [ ] EXPOSE 80 present

**Backend Dockerfile**:
- [ ] Uses node:20-alpine for both stages
- [ ] Multi-stage build present
- [ ] Installs dumb-init
- [ ] Non-root user configured
- [ ] Only production dependencies in runtime
- [ ] Health check defined
- [ ] EXPOSE 3001 present

### Docker Compose Review

**docker-compose.yml**:
- [ ] All services defined (frontend, backend, database)
- [ ] Port mappings correct
- [ ] Health checks for all services
- [ ] Dependencies specified
- [ ] Network defined
- [ ] Volumes defined
- [ ] Environment variables from .env
- [ ] Restart policy: unless-stopped
- [ ] Logging configured

**docker-compose.dev.yml**:
- [ ] All services defined
- [ ] Volume mounts for source code
- [ ] npm run dev commands
- [ ] Correct ports (5173, 3001, 5432)
- [ ] Environment variables set
- [ ] No build context (uses images directly)

### .dockerignore Review

- [ ] frontend/.dockerignore excludes unnecessary files
- [ ] backend/.dockerignore excludes unnecessary files
- [ ] .dockerignore in root covers everything

## Security Checklist

- [ ] No .env file committed to git
  ```powershell
  git status | findstr ".env"
  # Expected: No .env in output
  ```

- [ ] ANTHROPIC_API_KEY never in Dockerfile or code
  ```powershell
  # Check Dockerfiles
  grep -r "ANTHROPIC_API_KEY=" frontend/Dockerfile backend/Dockerfile
  # Expected: No results
  ```

- [ ] Non-root users in containers
  ```powershell
  # Check frontend
  docker-compose exec frontend whoami
  # Expected: nginx (or user specified in Dockerfile)

  # Check backend
  docker-compose exec backend whoami
  # Expected: nodejs (or user specified in Dockerfile)
  ```

- [ ] Minimal attack surface
  - [ ] Alpine images used (small size)
  - [ ] Only necessary dependencies included
  - [ ] No development tools in production images

## Performance Checklist

- [ ] Images are reasonably sized
  ```powershell
  docker image ls | findstr prompt
  # Frontend production image should be < 100MB
  # Backend production image should be < 200MB
  ```

- [ ] Build times are acceptable
  ```powershell
  # Time the build
  Measure-Command { docker-compose build }
  # Expected: < 5 minutes for clean build
  ```

- [ ] Hot reload is fast (development)
  ```powershell
  # Edit frontend file
  # Expected: Changes visible in browser in < 3 seconds

  # Edit backend file
  # Check logs: docker-compose logs -f backend
  # Expected: Recompilation completes in < 5 seconds
  ```

## Cleanup & Validation

### Clean Up Containers

- [ ] Stop development services
  ```powershell
  docker-compose -f docker-compose.dev.yml down
  ```

- [ ] Stop production services
  ```powershell
  docker-compose down
  ```

- [ ] Verify no containers running
  ```powershell
  docker ps
  # Expected: No containers listed
  ```

### Verify Persistence

- [ ] Database volume persists after container removal
  ```powershell
  docker-compose down
  docker-compose up -d

  # Data should still be present
  docker-compose exec database psql -U app_user -d prompt_optimizer -c "SELECT COUNT(*) FROM [table];"
  # Expected: Previous data still there
  ```

## Documentation Review

- [ ] DOCKER.md explains configuration
- [ ] DOCKER-WINDOWS.md covers Windows setup
- [ ] DOCKER-SETUP.md provides quick reference
- [ ] This checklist covers all validation points
- [ ] All file locations documented

## Testing Scripts

### Run All Validations

Create a PowerShell script to run all checks:

```powershell
# Save as validate-docker.ps1

Write-Host "Docker Configuration Validation" -ForegroundColor Cyan
Write-Host "==============================" -ForegroundColor Cyan

# Check Docker installation
Write-Host "`nChecking Docker installation..."
docker --version
docker-compose --version
docker ps

# Check files exist
Write-Host "`nChecking required files..."
$files = @(
    "frontend/Dockerfile",
    "frontend/nginx.conf",
    "backend/Dockerfile",
    "docker-compose.yml",
    "docker-compose.dev.yml",
    ".env.example"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "✓ $file" -ForegroundColor Green
    } else {
        Write-Host "✗ $file" -ForegroundColor Red
    }
}

# Check .env exists
if (Test-Path ".env") {
    Write-Host "✓ .env file exists" -ForegroundColor Green
    if (Select-String "ANTHROPIC_API_KEY" .env) {
        Write-Host "✓ ANTHROPIC_API_KEY is set" -ForegroundColor Green
    } else {
        Write-Host "✗ ANTHROPIC_API_KEY not set in .env" -ForegroundColor Red
    }
} else {
    Write-Host "✗ .env file missing" -ForegroundColor Red
}

# Check images
Write-Host "`nChecking Docker images..."
docker image ls | findstr prompt

Write-Host "`nValidation complete!" -ForegroundColor Cyan
```

## Post-Validation Steps

Once all checks pass:

- [ ] Document any deviations from standard setup
- [ ] Create backup of .env file (safely stored)
- [ ] Share DOCKER.md with team members
- [ ] Set up monitoring and alerting (production)
- [ ] Document deployment procedures
- [ ] Test disaster recovery (database backup/restore)

## Troubleshooting Guide

If any check fails:

1. **Docker not installed**: Install from https://www.docker.com/products/docker-desktop
2. **Port conflicts**: Kill process or use different ports in docker-compose.yml
3. **Insufficient resources**: Allocate more CPU/Memory in Docker Desktop settings
4. **File not found**: Verify file paths and directory structure
5. **Health check failing**: Check logs with `docker-compose logs [service]`
6. **Database connection error**: Verify DATABASE_URL and credentials
7. **Hot reload not working**: Check file sharing in Docker Desktop settings
8. **Image build failing**: Check .dockerignore doesn't exclude essential files

## Final Validation Command

Run this to see overall status:

```powershell
Write-Host "=== Docker Configuration Status ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Docker Version:" -ForegroundColor Yellow
docker --version
Write-Host ""
Write-Host "Docker Compose Version:" -ForegroundColor Yellow
docker-compose --version
Write-Host ""
Write-Host "Services Status:" -ForegroundColor Yellow
docker-compose ps
Write-Host ""
Write-Host "Images Available:" -ForegroundColor Yellow
docker image ls | findstr prompt
Write-Host ""
Write-Host "Volumes:" -ForegroundColor Yellow
docker volume ls | findstr postgres
```

## Sign-Off

Once all checks pass and services are running correctly:

- [ ] Development environment fully functional
- [ ] Production environment tested
- [ ] All services healthy
- [ ] Hot reloading working
- [ ] Database persistent
- [ ] Security validated
- [ ] Documentation complete
- [ ] Team trained on Docker setup

**Docker configuration is ready for development and deployment!**
