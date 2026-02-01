# Docker on Windows for Prompt Optimization Webpage

This guide covers Docker setup and usage specifically for Windows developers using Docker Desktop.

## Installation & Setup

### Prerequisites

- Windows 10 Professional, Enterprise, or Education (version 2004 or later)
- Windows 11 (any version)
- Hyper-V enabled
- At least 8GB RAM (16GB recommended for comfortable development)
- 50GB free disk space

### Step 1: Install Docker Desktop

1. Download Docker Desktop from: https://www.docker.com/products/docker-desktop
2. Run the installer and follow the setup wizard
3. When prompted, enable WSL 2 (Windows Subsystem for Linux 2) - this is recommended
4. Restart your computer
5. Launch Docker Desktop from the Start menu

### Step 2: Verify Installation

Open PowerShell and run:

```powershell
docker --version
docker-compose --version
```

Both commands should return version information.

### Step 3: Configure Docker Desktop for Windows

#### Allocate Sufficient Resources

1. Right-click Docker icon in system tray > Settings
2. Go to Resources > Advanced
3. Configure:
   - **CPUs**: 4 or more
   - **Memory**: 4GB minimum, 8GB recommended
   - **Disk image size**: 64GB minimum
4. Click "Apply & Restart"

#### Enable File Sharing

1. Settings > Resources > File Sharing
2. Ensure your project directory is in the shared paths
3. For example: `D:\Projects`

#### WSL 2 Backend (Recommended)

1. Settings > General
2. Check "Use the new WSL 2 based engine"
3. Click "Apply & Restart"

Benefits of WSL 2:
- Better performance for file operations
- Better Docker compatibility
- Native Linux kernel for containers

## Quick Start

### Option 1: Using PowerShell Script (Recommended)

The project includes a convenient PowerShell script for managing Docker:

```powershell
# Development mode with hot reload
.\docker-start.ps1 dev

# Or start in background
.\docker-start.ps1 dev-bg

# View logs
.\docker-start.ps1 logs

# Check service status
.\docker-start.ps1 ps

# Stop services
.\docker-start.ps1 stop
```

### Option 2: Using Batch Script

```batch
REM Development mode
docker-start.bat dev

REM Production mode
docker-start.bat prod

REM View logs
docker-start.bat logs

REM Stop services
docker-start.bat stop
```

### Option 3: Direct Docker Compose Commands

```powershell
# Development
docker-compose -f docker-compose.dev.yml up

# Production
docker-compose build
docker-compose up -d

# Stop
docker-compose down
```

## Development Workflow

### 1. Start Development Environment

```powershell
# Option A: Interactive (see logs in real-time)
.\docker-start.ps1 dev

# Option B: Background
.\docker-start.ps1 dev-bg
```

### 2. Access Services

- **Frontend**: http://localhost:5173 (Vite development server)
- **Backend**: http://localhost:3001 (Express API)
- **Database**: localhost:5432 (PostgreSQL)

### 3. Make Code Changes

Changes to source files are automatically detected:
- **Frontend**: Vite hot module reload (HMR) - refreshes instantly
- **Backend**: ts-node-dev watches for changes and auto-reloads

### 4. View Logs

```powershell
# All services
.\docker-start.ps1 logs

# Specific service
docker-compose logs -f frontend
docker-compose logs -f backend
docker-compose logs -f database

# Last 50 lines
docker-compose logs --tail=50 -f backend
```

### 5. Access Container Shell

```powershell
# Backend shell (Node.js environment)
.\docker-start.ps1 shell backend

# Frontend shell
.\docker-start.ps1 shell frontend

# Database shell (PostgreSQL)
docker-compose exec database sh
```

### 6. Run Commands in Container

```powershell
# Install a new package in backend
docker-compose exec backend npm install <package-name>

# Run migrations
docker-compose exec backend npm run migrate

# Check Node version
docker-compose exec backend node --version
```

## Common Windows-Specific Issues

### Issue 1: Port Already in Use

Windows might have services using ports 80, 443, or 3001.

**Solution**:

```powershell
# Find what's using a port (PowerShell as Administrator)
netstat -ano | findstr :80
netstat -ano | findstr :3001

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or use different ports in docker-compose.yml
# Change "80:80" to "8080:80" and "3001:3001" to "3001:3001"
```

### Issue 2: File Permissions / Mounting Issues

**Problem**: Container can't access files on Windows drive

**Solution**:

1. Ensure project directory is in File Sharing settings:
   - Docker Settings > Resources > File Sharing
   - Add your project directory (e.g., `D:\Projects`)

2. Use forward slashes in paths:
   ```yaml
   volumes:
     - ./frontend:/app  # Correct
     - .\frontend:/app  # Avoid
   ```

### Issue 3: Slow File Operations

**Problem**: Docker operations are slow on Windows

**Solutions**:

1. **Use WSL 2 backend** (see Configuration section):
   - Much better performance
   - Recommended for Windows 10/11

2. **Exclude directories from Docker**:
   - Add patterns to `.dockerignore`
   - Exclude node_modules, dist, etc.

3. **Move project to WSL 2 filesystem**:
   - Store projects in WSL file system
   - Access via: `\\wsl$\Ubuntu\home\username\projects`

### Issue 4: Out of Disk Space

**Problem**: Docker images consume lots of space

**Solutions**:

```powershell
# See disk usage
docker system df

# Remove unused images
docker image prune -a

# Remove unused volumes
docker volume prune

# Full cleanup
docker system prune -a --volumes
```

### Issue 5: Services Not Starting

**Problem**: Services fail to start or keep restarting

**Solutions**:

```powershell
# Check Docker daemon is running
docker ps

# Check service logs
.\docker-start.ps1 logs

# Restart Docker Desktop
# Right-click Docker icon > Restart

# Check resource allocation
# Settings > Resources > see if memory is insufficient

# Full cleanup and restart
docker-compose down -v
docker system prune -a
docker-compose -f docker-compose.dev.yml up
```

## Environment Setup

### 1. Create .env File

```powershell
copy .env.example .env
```

### 2. Edit .env with Your Credentials

Open `.env` in your editor (Notepad, VS Code, etc.):

```
ANTHROPIC_API_KEY=sk-ant-your-key-here
DB_PASSWORD=your-secure-password
```

### 3. Reload Containers

```powershell
docker-compose -f docker-compose.dev.yml down
docker-compose -f docker-compose.dev.yml up -d
```

## Database Management (Development)

### Connect to PostgreSQL

```powershell
# Using psql in container
docker-compose exec database psql -U app_user -d prompt_optimizer_dev

# Or from Windows (if psql is installed)
psql -h localhost -U app_user -d prompt_optimizer_dev
```

### Database Commands

```sql
-- List databases
\l

-- Switch database
\c prompt_optimizer_dev

-- List tables
\dt

-- Run SQL commands
SELECT * FROM users;

-- Exit
\q
```

### Backup Database

```powershell
# Backup to file
docker-compose exec database pg_dump -U app_user prompt_optimizer_dev > backup.sql

# Restore from file
docker-compose exec -T database psql -U app_user prompt_optimizer_dev < backup.sql
```

## VS Code Integration

### 1. Install Docker Extension

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "Docker"
4. Install official Docker extension

### 2. Use Docker Containers

Create `.devcontainer/devcontainer.json`:

```json
{
  "name": "Prompt Optimizer Dev",
  "dockerComposeFile": "../docker-compose.dev.yml",
  "service": "backend",
  "workspaceFolder": "/app",
  "customizations": {
    "vscode": {
      "extensions": [
        "ms-vscode.vscode-typescript-next",
        "dbaeumer.vscode-eslint"
      ]
    }
  }
}
```

Then: Command Palette > "Dev Containers: Reopen in Container"

## PowerShell Script Usage Details

### Development Mode

```powershell
# Start with real-time logs (Ctrl+C to stop)
.\docker-start.ps1 dev

# Start in background
.\docker-start.ps1 dev-bg

# View logs
.\docker-start.ps1 logs

# View backend logs only
.\docker-start.ps1 logs backend

# Check status
.\docker-start.ps1 ps

# Get shell access
.\docker-start.ps1 shell backend
```

### Production Mode

```powershell
# Build and start production
.\docker-start.ps1 prod

# Stop services (keep volumes)
.\docker-start.ps1 stop

# Stop and remove containers (keep volumes)
.\docker-start.ps1 down

# Rebuild images
.\docker-start.ps1 build

# Full cleanup (dangerous!)
.\docker-start.ps1 clean
```

## Performance Tuning

### 1. Docker Desktop Settings

For best performance:

- **CPUs**: Allocate 4-6 cores (leave some for Windows)
- **Memory**: Allocate 4-8GB
- **Disk size**: 64GB or more
- **WSL 2**: Enable this backend
- **VirtualizationPlatform**: Enable in Windows Features

### 2. .env Optimization

```
NODE_ENV=development
CHOKIDAR_USEPOLLING=false  # For hot reload
```

### 3. Volume Performance

Add to docker-compose.dev.yml for better performance:

```yaml
volumes:
  - ./frontend:/app:cached
  - ./backend:/app:cached
```

The `:cached` flag improves performance on Docker Desktop.

## Building for Production

### 1. Build Production Images

```powershell
.\docker-start.ps1 build

# Or directly
docker-compose build
```

### 2. Test Production Build Locally

```powershell
# Create .env with production values
copy .env.example .env
# Edit .env with your production secrets

# Run production containers
.\docker-start.ps1 prod

# Check status
.\docker-start.ps1 ps

# View logs
.\docker-start.ps1 logs
```

### 3. Access Production

- **Frontend**: http://localhost (port 80)
- **Backend**: http://localhost:3001

## Image Cleanup

### Remove Unused Images

```powershell
# Remove dangling images
docker image prune

# Remove all unused images
docker image prune -a

# Remove specific image
docker rmi <image-name>
```

### View Images

```powershell
# List all images
docker image ls

# List images with size
docker image ls --no-trunc

# Search for Prompt Optimizer images
docker image ls | findstr prompt
```

## Network Debugging

### Test Container Network

```powershell
# From frontend container
docker-compose exec frontend wget -O- http://backend:3001/health

# From backend container
docker-compose exec backend wget -O- http://database:5432

# Check network
docker network ls
docker network inspect prompt-network
```

### Port Forwarding Test

```powershell
# Test frontend
curl http://localhost

# Test backend
curl http://localhost:3001/health
```

## Monitoring & Logs

### Real-time Resource Usage

```powershell
# Watch resources
docker stats

# Watch specific container
docker stats prompt-optimizer-backend
```

### View All Logs

```powershell
# Last 100 lines
docker-compose logs --tail=100

# With timestamps
docker-compose logs -f -t

# Only errors
docker-compose logs | findstr ERROR
```

## Troubleshooting Checklist

Before seeking help:

- [ ] Docker Desktop is running
- [ ] Resources allocated (4+ CPU, 4+ GB RAM)
- [ ] Project directory is in File Sharing
- [ ] .env file is created and populated
- [ ] WSL 2 backend enabled (Windows 10+)
- [ ] All services healthy: `.\docker-start.ps1 ps`
- [ ] Logs checked: `.\docker-start.ps1 logs`
- [ ] No port conflicts
- [ ] Disk space available (50GB+)

## Additional Resources

- [Docker Desktop Installation Guide](https://docs.docker.com/desktop/install/windows-install/)
- [Docker Desktop for Windows Troubleshooting](https://docs.docker.com/desktop/troubleshoot/)
- [WSL 2 Setup Guide](https://docs.microsoft.com/en-us/windows/wsl/install-win10)
- [Docker Compose on Windows](https://docs.docker.com/desktop/dev-environments/develop-with-compose/)
- [VS Code Remote Containers](https://code.visualstudio.com/docs/remote/containers)

## Getting Help

If you encounter issues:

1. Check Docker Desktop is running (look for Docker icon in system tray)
2. Run: `docker ps` to verify Docker is working
3. Check logs: `.\docker-start.ps1 logs`
4. Verify .env file exists and has ANTHROPIC_API_KEY
5. Try: `docker system prune -a` and restart
6. Check Docker Desktop > Troubleshoot > Reset or Restart

## Windows-Specific Tips

- Use PowerShell (not Command Prompt) for better experience
- Run commands from project root directory
- Use forward slashes in paths even on Windows
- Docker Desktop stores data in: `%AppData%\Docker`
- WSL 2 provides significantly better performance
- Consider moving projects to WSL 2 filesystem for fastest performance
