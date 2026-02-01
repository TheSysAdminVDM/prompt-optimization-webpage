# Setup Guide

Detailed step-by-step setup instructions for the Prompt Optimization Webpage project on Windows.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Docker Desktop Setup](#docker-desktop-setup)
4. [Obtaining Anthropic API Key](#obtaining-anthropic-api-key)
5. [Configuration](#configuration)
6. [Running in Development Mode](#running-in-development-mode)
7. [Running in Production Mode](#running-in-production-mode)
8. [Verification](#verification)
9. [Common Issues](#common-issues)
10. [Next Steps](#next-steps)

## Prerequisites

Before beginning installation, ensure your Windows system meets these requirements:

### Required Software

| Software | Minimum Version | Download Link |
|----------|----------------|---------------|
| Windows | 10/11 64-bit | - |
| Node.js | 20.x or higher | [nodejs.org](https://nodejs.org/) |
| npm | 10.x or higher | Included with Node.js |
| Git | Latest | [git-scm.com](https://git-scm.com/) |
| Docker Desktop | Latest | [docker.com](https://www.docker.com/products/docker-desktop) |

### System Requirements

- **RAM**: 8GB minimum, 16GB recommended
- **Disk Space**: 5GB free space
- **CPU**: 64-bit processor with virtualization support
- **Internet**: Active connection for downloads and API calls

### Required Accounts

- **Anthropic Account**: For Claude API access
  - Sign up at [console.anthropic.com](https://console.anthropic.com/)
  - Credit card required for API usage

## Installation Steps

### Step 1: Install Node.js

1. **Download Node.js**:
   - Visit [nodejs.org](https://nodejs.org/)
   - Download the **LTS** version (20.x or higher)
   - Choose Windows Installer (.msi) 64-bit

2. **Run Installer**:
   - Double-click the downloaded `.msi` file
   - Follow installation wizard
   - Accept license agreement
   - Keep default installation path: `C:\Program Files\nodejs\`
   - Ensure "Add to PATH" is checked

3. **Verify Installation**:
   ```powershell
   # Open PowerShell and run:
   node --version
   # Should output: v20.x.x or higher

   npm --version
   # Should output: 10.x.x or higher
   ```

### Step 2: Install Git

1. **Download Git**:
   - Visit [git-scm.com/download/win](https://git-scm.com/download/win)
   - Download will start automatically

2. **Run Installer**:
   - Use recommended settings
   - Select "Use Git from Windows Command Prompt"
   - Select "Checkout Windows-style, commit Unix-style line endings"

3. **Verify Installation**:
   ```powershell
   git --version
   # Should output: git version 2.x.x or higher
   ```

### Step 3: Clone Repository

1. **Create Project Directory**:
   ```powershell
   # Open PowerShell
   cd D:\Projects
   # Or choose your preferred location
   ```

2. **Clone Repository**:
   ```powershell
   git clone <repository-url>
   # Replace <repository-url> with actual repository URL

   # Navigate into project
   cd "Promt Optimization Webpage"
   ```

3. **Verify Structure**:
   ```powershell
   ls
   # Should show: backend, frontend, docker-compose.yml, etc.
   ```

### Step 4: Install Project Dependencies

#### Frontend Dependencies

1. **Navigate to Frontend**:
   ```powershell
   cd frontend
   ```

2. **Install Dependencies**:
   ```powershell
   npm install
   ```

   This will install:
   - React 18.2
   - TypeScript 5.2
   - Vite 5.0
   - Tailwind CSS 3.4
   - And all other dependencies

3. **Verify Installation**:
   ```powershell
   # Check for node_modules folder
   ls
   # Should include: node_modules, package.json, src, etc.
   ```

#### Backend Dependencies

1. **Navigate to Backend**:
   ```powershell
   cd ..\backend
   ```

2. **Install Dependencies**:
   ```powershell
   npm install
   ```

   This will install:
   - Express 4.21
   - TypeScript 5.7
   - Anthropic SDK 0.32
   - And all other dependencies

3. **Verify Installation**:
   ```powershell
   ls
   # Should include: node_modules, package.json, src, etc.
   ```

## Docker Desktop Setup

### Step 1: Install Docker Desktop

1. **Download Docker Desktop**:
   - Visit [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop)
   - Click "Download for Windows"

2. **System Requirements Check**:
   - Ensure virtualization is enabled in BIOS
   - Check if WSL 2 is installed (Windows 10/11)

3. **Run Installer**:
   - Double-click `Docker Desktop Installer.exe`
   - Follow installation wizard
   - Choose "Use WSL 2 instead of Hyper-V" (recommended)
   - Complete installation
   - **Restart computer** when prompted

### Step 2: Configure Docker Desktop

1. **Launch Docker Desktop**:
   - Start Docker Desktop from Start Menu
   - Wait for Docker engine to start (whale icon in system tray)

2. **Initial Setup**:
   - Accept terms of service
   - Skip tutorial (optional)
   - Sign in or skip (Docker Hub account optional for this project)

3. **Configure Resources**:
   - Open Docker Desktop
   - Click Settings (gear icon)
   - Navigate to **Resources** > **Advanced**
   - Recommended settings:
     - **CPUs**: 4 (or 50% of available)
     - **Memory**: 4 GB minimum, 8 GB recommended
     - **Swap**: 1 GB
     - **Disk image size**: 64 GB
   - Click **Apply & Restart**

4. **Enable File Sharing**:
   - Go to **Resources** > **File Sharing**
   - Ensure your project drive (e.g., `D:\`) is shared
   - Click **Apply & Restart**

### Step 3: Verify Docker Installation

1. **Check Docker Version**:
   ```powershell
   docker --version
   # Should output: Docker version 24.x.x or higher

   docker-compose --version
   # Should output: Docker Compose version 2.x.x or higher
   ```

2. **Test Docker**:
   ```powershell
   docker run hello-world
   # Should download and run test container successfully
   ```

3. **Check Docker Status**:
   ```powershell
   docker info
   # Should show system information without errors
   ```

## Obtaining Anthropic API Key

### Step 1: Create Anthropic Account

1. **Sign Up**:
   - Visit [console.anthropic.com](https://console.anthropic.com/)
   - Click "Sign Up"
   - Enter email and create password
   - Verify email address

2. **Add Payment Method**:
   - Navigate to **Settings** > **Billing**
   - Click "Add Payment Method"
   - Enter credit card information
   - Save payment method

3. **Add Credits** (Optional):
   - Claude API uses pay-as-you-go pricing
   - Add initial credits if desired (e.g., $10)
   - Monitor usage in billing dashboard

### Step 2: Generate API Key

1. **Navigate to API Keys**:
   - In Anthropic Console, go to **Settings** > **API Keys**
   - Click "Create Key"

2. **Configure Key**:
   - **Name**: "Prompt Optimization Webapp" (or your choice)
   - **Workspace**: Default (or select workspace)
   - Click "Create Key"

3. **Copy API Key**:
   - **IMPORTANT**: Copy the key immediately
   - The key will only be shown once
   - Store securely (e.g., password manager)
   - Format: `sk-ant-api03-...` (long alphanumeric string)

### Step 3: Understand Pricing

**Claude Sonnet 4.5 Pricing** (as of 2026):
- Input: ~$3 per million tokens
- Output: ~$15 per million tokens

**Estimated Costs**:
- Average prompt optimization: ~500-1000 tokens total
- Cost per optimization: $0.01 - $0.02
- 100 optimizations: ~$1.00 - $2.00

**Cost Control**:
- Set billing alerts in Anthropic Console
- Monitor usage in Settings > Usage
- Implement rate limiting (see DOCUMENTATION.md)

## Configuration

### Step 1: Create Environment File

1. **Navigate to Project Root**:
   ```powershell
   cd "D:\Projects\Promt Optimization Webpage"
   ```

2. **Copy Example File**:
   ```powershell
   cp .env.example .env
   ```

   Or manually:
   - Open `.env.example` in text editor
   - Save As `.env` (no .txt extension)

### Step 2: Edit Environment Variables

1. **Open .env File**:
   ```powershell
   notepad .env
   ```

   Or use your preferred editor (VS Code, Notepad++, etc.)

2. **Configure Variables**:
   ```env
   # Required: Your Anthropic API Key
   ANTHROPIC_API_KEY=sk-ant-api03-YOUR-ACTUAL-KEY-HERE

   # Optional: Database password (for production)
   DB_PASSWORD=your_secure_password_here

   # Frontend API URL
   VITE_API_URL=http://localhost:3001

   # Node environment
   NODE_ENV=development
   ```

3. **Save and Close**:
   - Save the file
   - Ensure it's named exactly `.env` (not `.env.txt`)

### Step 3: Verify Configuration

1. **Check File Exists**:
   ```powershell
   ls .env
   # Should show .env file
   ```

2. **Verify Content** (without exposing key):
   ```powershell
   # On Windows, use:
   type .env | findstr ANTHROPIC
   # Should show: ANTHROPIC_API_KEY=sk-ant-api03-...
   ```

## Running in Development Mode

### Option 1: Local Development (No Docker)

Best for active development with fastest reload times.

#### Terminal 1: Start Backend

1. **Open PowerShell**:
   ```powershell
   cd "D:\Projects\Promt Optimization Webpage\backend"
   ```

2. **Start Backend Server**:
   ```powershell
   npm run dev
   ```

3. **Expected Output**:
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

4. **Verify Backend**:
   - Open browser to http://localhost:3001/api/health
   - Should see: `{"status":"healthy",...}`

#### Terminal 2: Start Frontend

1. **Open New PowerShell Window**:
   ```powershell
   cd "D:\Projects\Promt Optimization Webpage\frontend"
   ```

2. **Start Frontend Dev Server**:
   ```powershell
   npm run dev
   ```

3. **Expected Output**:
   ```
   VITE v5.0.8  ready in 1234 ms

   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ➜  press h to show help
   ```

4. **Access Application**:
   - Open browser to http://localhost:5173
   - Application should load with prompt input

### Option 2: Docker Development Mode

Best for environment consistency and full-stack testing.

1. **Navigate to Project Root**:
   ```powershell
   cd "D:\Projects\Promt Optimization Webpage"
   ```

2. **Start Docker Services**:
   ```powershell
   docker-compose -f docker-compose.dev.yml up
   ```

   **First run notes**:
   - Will download base images (node:20-alpine, postgres:16-alpine)
   - Will install dependencies in containers
   - May take 5-10 minutes initially

3. **Expected Output**:
   ```
   [+] Running 3/3
    ✔ Container prompt-optimizer-db-dev      Started
    ✔ Container prompt-optimizer-backend-dev Started
    ✔ Container prompt-optimizer-frontend-dev Started

   Attaching to backend-dev, frontend-dev, database-dev
   backend-dev  | Server running on port: 3001
   frontend-dev | VITE v5.0.8 ready in 1234 ms
   frontend-dev | ➜  Local: http://localhost:5173/
   ```

4. **Access Application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001
   - Database: localhost:5432 (for debugging)

5. **View Logs**:
   ```powershell
   # All services
   docker-compose -f docker-compose.dev.yml logs -f

   # Specific service
   docker-compose -f docker-compose.dev.yml logs -f backend
   ```

6. **Stop Services**:
   ```powershell
   # Graceful stop (Ctrl+C in running terminal)
   # Or in new terminal:
   docker-compose -f docker-compose.dev.yml down
   ```

### Option 3: Using Helper Scripts

For convenience, use provided startup scripts:

#### PowerShell Script

```powershell
.\docker-start.ps1
```

**Features**:
- Checks Docker Desktop status
- Starts Docker if needed
- Launches services
- Displays health status
- Interactive menu

#### Batch Script

```cmd
docker-start.bat
```

**Features**:
- Simple command-line startup
- Error checking
- Helpful output

## Running in Production Mode

### Step 1: Build and Start

1. **Navigate to Project Root**:
   ```powershell
   cd "D:\Projects\Promt Optimization Webpage"
   ```

2. **Build and Start Services**:
   ```powershell
   docker-compose up -d
   ```

   **-d flag**: Runs in detached mode (background)

3. **Monitor Build Progress**:
   ```powershell
   docker-compose logs -f
   ```

   **Build process**:
   - Compiles TypeScript
   - Bundles frontend assets
   - Optimizes images
   - May take 5-15 minutes first time

### Step 2: Verify Services

1. **Check Container Status**:
   ```powershell
   docker-compose ps
   ```

   **Expected output**:
   ```
   NAME                        STATUS              PORTS
   prompt-optimizer-frontend   Up (healthy)        0.0.0.0:80->80/tcp
   prompt-optimizer-backend    Up (healthy)        0.0.0.0:3001->3001/tcp
   prompt-optimizer-db         Up (healthy)        5432/tcp
   ```

2. **Check Health**:
   ```powershell
   # Wait for health checks to pass
   docker-compose ps | findstr healthy
   ```

### Step 3: Access Application

1. **Frontend**:
   - Open browser to http://localhost
   - Should see production-optimized site
   - Served by nginx (port 80)

2. **Backend API**:
   - http://localhost:3001/api/health
   - Should return health status

### Step 4: Monitor Logs

```powershell
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f frontend
docker-compose logs -f backend
docker-compose logs -f database
```

### Step 5: Stop Production

```powershell
# Stop but keep data
docker-compose down

# Stop and remove volumes (deletes database data)
docker-compose down -v
```

## Verification

### Checklist

After setup, verify each component:

#### 1. Node.js Installation
```powershell
node --version  # Should be v20.x.x or higher
npm --version   # Should be v10.x.x or higher
```

#### 2. Docker Installation
```powershell
docker --version         # Should be 24.x.x or higher
docker-compose --version # Should be 2.x.x or higher
docker info             # Should show system info
```

#### 3. Project Dependencies
```powershell
# Frontend
cd frontend
ls node_modules  # Should exist and be populated

# Backend
cd ..\backend
ls node_modules  # Should exist and be populated
```

#### 4. Environment Configuration
```powershell
cd ..
type .env | findstr ANTHROPIC_API_KEY
# Should show: ANTHROPIC_API_KEY=sk-ant-api03-...
```

#### 5. Backend Health
- URL: http://localhost:3001/api/health
- Expected: `{"status":"healthy","timestamp":"...","service":"Prompt Optimization API","version":"1.0.0"}`

#### 6. Frontend Loading
- URL: http://localhost:5173 (dev) or http://localhost (prod)
- Should display: Header with "Prompt Optimizer" title
- Should display: Two text areas side by side
- Should display: Theme toggle button
- Should be responsive (resize browser to test)

#### 7. Full Integration Test

1. **Navigate to Application**:
   - Open http://localhost:5173 (dev) or http://localhost (prod)

2. **Enter Test Prompt**:
   ```
   write a story
   ```

3. **Click "Optimize Prompt"**:
   - Loading spinner should appear
   - Should take 2-5 seconds

4. **Verify Result**:
   - Right panel should populate with optimized prompt
   - Should be longer and more detailed than original
   - Should include specific improvements

5. **Test Copy Function**:
   - Click "Copy to Clipboard" button
   - Paste in text editor
   - Should contain full optimized prompt

6. **Test Theme Toggle**:
   - Click sun/moon icon in header
   - Page should switch between light and dark mode
   - Reload page - theme should persist

## Common Issues

### Issue 1: "npm install" Fails

**Symptoms**:
```
npm ERR! code EACCES
npm ERR! permission denied
```

**Solutions**:
1. Run PowerShell as Administrator
2. Clear npm cache:
   ```powershell
   npm cache clean --force
   ```
3. Delete `node_modules` and retry:
   ```powershell
   rm -r node_modules
   npm install
   ```

### Issue 2: Docker Desktop Won't Start

**Symptoms**:
- Docker Desktop shows "Starting..." indefinitely
- Error: "WSL 2 installation is incomplete"

**Solutions**:

1. **Install WSL 2**:
   ```powershell
   # Run as Administrator
   wsl --install
   wsl --set-default-version 2
   ```

2. **Enable Virtualization**:
   - Restart computer
   - Enter BIOS (F2, F10, or DEL during boot)
   - Enable Intel VT-x or AMD-V
   - Save and exit

3. **Update WSL Kernel**:
   - Download from [Microsoft WSL2 Kernel](https://aka.ms/wsl2kernel)
   - Install and restart Docker Desktop

### Issue 3: Port Already in Use

**Symptoms**:
```
Error: Port 3001 is already in use
```

**Solutions**:

1. **Find Process Using Port**:
   ```powershell
   netstat -ano | findstr :3001
   ```

2. **Kill Process**:
   ```powershell
   # Note the PID from above command
   taskkill /PID <PID> /F
   ```

3. **Or Use Different Port**:
   ```powershell
   # In .env file
   PORT=3002
   VITE_API_URL=http://localhost:3002
   ```

### Issue 4: "Unable to Connect to Server"

**Symptoms**:
- Frontend loads but shows connection error
- Network tab shows failed requests

**Solutions**:

1. **Verify Backend Running**:
   ```powershell
   curl http://localhost:3001/api/health
   ```

2. **Check VITE_API_URL**:
   ```env
   # In .env file - should match backend port
   VITE_API_URL=http://localhost:3001
   ```

3. **Restart Frontend** (needed after .env change):
   ```powershell
   # Stop dev server (Ctrl+C)
   npm run dev
   ```

### Issue 5: Invalid API Key

**Symptoms**:
```
Error: Invalid API key configuration
```

**Solutions**:

1. **Verify Key Format**:
   - Should start with `sk-ant-api03-`
   - Should be long alphanumeric string
   - No spaces or quotes in .env file

2. **Check Console**:
   - Login to [console.anthropic.com](https://console.anthropic.com/)
   - Verify key is active
   - Regenerate if necessary

3. **Restart Backend** (needed after .env change):
   ```powershell
   # If running locally
   # Stop with Ctrl+C, then:
   npm run dev

   # If using Docker
   docker-compose restart backend
   ```

### Issue 6: Theme Not Working

**Symptoms**:
- Toggle button doesn't change theme
- Theme resets on reload

**Solutions**:

1. **Clear Browser Cache**:
   - Ctrl+Shift+Delete
   - Clear localStorage

2. **Check Browser Console**:
   - F12 to open DevTools
   - Look for JavaScript errors

3. **Verify localStorage**:
   ```javascript
   // In browser console
   localStorage.getItem('theme')
   // Should show 'light' or 'dark'
   ```

### Issue 7: Docker Build Fails

**Symptoms**:
```
ERROR [internal] load metadata for docker.io/library/node:20-alpine
```

**Solutions**:

1. **Check Internet Connection**:
   - Docker needs to pull base images

2. **Restart Docker Desktop**:
   - Right-click whale icon in tray
   - Select "Restart Docker Desktop"

3. **Clear Docker Cache**:
   ```powershell
   docker system prune -a
   # Warning: Removes all unused images
   ```

4. **Manual Image Pull**:
   ```powershell
   docker pull node:20-alpine
   docker pull postgres:16-alpine
   docker pull nginx:alpine
   ```

## Next Steps

After successful setup:

### 1. Explore the Application

- Test with various prompts
- Try different prompt types (creative, technical, etc.)
- Experiment with the optional context field
- Test theme switching

### 2. Review Documentation

- Read [README.md](./README.md) for overview
- Study [DOCUMENTATION.md](./DOCUMENTATION.md) for technical details
- Review code in `frontend/src` and `backend/src`

### 3. Start Developing

- Make code changes
- Test hot reload functionality
- Try building new components
- Experiment with styling

### 4. Join Development

- Set up Git workflow
- Create feature branches
- Submit pull requests
- Report issues

### 5. Deploy to Production

- Choose hosting provider (AWS, Azure, DigitalOcean, etc.)
- Set up domain and SSL
- Configure environment variables
- Deploy Docker containers
- Set up monitoring and logging

## Support Resources

### Documentation
- [README.md](./README.md) - Project overview
- [DOCUMENTATION.md](./DOCUMENTATION.md) - Technical documentation
- [DOCKER.md](./DOCKER.md) - Docker-specific guide

### External Resources
- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Docker Documentation](https://docs.docker.com/)
- [Anthropic API Documentation](https://docs.anthropic.com/)

### Community
- GitHub Issues (for bug reports)
- Stack Overflow (for general questions)
- Discord/Slack (if available)

---

**Setup Complete!** You're now ready to use and develop the Prompt Optimization Webpage.

**Questions?** Check [DOCUMENTATION.md](./DOCUMENTATION.md) or open an issue.
