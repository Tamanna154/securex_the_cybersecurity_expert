# 🖥️ SecureX Local Development Setup Guide

This comprehensive guide will walk you through setting up SecureX on your local machine for development purposes.

## 📋 Prerequisites

Before starting, ensure you have the following installed on your system:

### Required Software

1. **Node.js (v18.0.0 or higher)**
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`
   - Should output: `v18.x.x` or higher

2. **npm (v8.0.0 or higher)** *(included with Node.js)*
   - Verify installation: `npm --version`
   - Should output: `8.x.x` or higher

3. **PostgreSQL (v13.0.0 or higher)**
   - **Windows**: Download from https://www.postgresql.org/download/windows/
   - **macOS**: Use Homebrew: `brew install postgresql`
   - **Linux**: `sudo apt-get install postgresql postgresql-contrib`
   - Verify installation: `psql --version`

4. **Git**
   - Download from: https://git-scm.com/downloads
   - Verify installation: `git --version`

### Optional but Recommended

- **VS Code** with extensions:
  - TypeScript and JavaScript Language Features
  - Tailwind CSS IntelliSense
  - ES7+ React/Redux/React-Native snippets
  - Prettier - Code formatter

## 🚀 Step-by-Step Setup

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd securex

# Verify you're in the correct directory
ls -la
# Should show: client/, server/, shared/, package.json, etc.
```

### Step 2: Install Dependencies

```bash
# Install all dependencies
npm install

# This will install both frontend and backend dependencies
# The process may take 2-3 minutes depending on your internet connection
```

If you encounter any issues, try:
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Step 3: Database Setup

#### 3.1 Start PostgreSQL Service

**Windows:**
```bash
# Start PostgreSQL service
net start postgresql-x64-14
# (replace 14 with your version number)
```

**macOS:**
```bash
# Start PostgreSQL service
brew services start postgresql
```

**Linux:**
```bash
# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### 3.2 Create Database

```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# Create database (run in PostgreSQL shell)
CREATE DATABASE securex;

# Create user (optional but recommended)
CREATE USER securex_user WITH PASSWORD 'your_secure_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE securex TO securex_user;

# Exit PostgreSQL shell
\q
```

#### 3.3 Verify Database Connection

```bash
# Test connection with the new database
psql -U securex_user -d securex -h localhost

# You should see:
# securex=>
```

### Step 4: Environment Configuration

#### 4.1 Create Environment File

```bash
# Create environment file (if it doesn't exist)
touch .env

# Or on Windows:
# type nul > .env
```

#### 4.2 Configure Environment Variables

Edit `.env` file with your preferred text editor:

```env
# Database Configuration
DATABASE_URL=postgresql://securex_user:your_secure_password@localhost:5432/securex

# Session Secret (generate a random string)
SESSION_SECRET=your-super-secure-random-session-secret-here

# Environment
NODE_ENV=development

# Server Configuration (optional)
PORT=5000
HOST=0.0.0.0
```

**Generating a Secure Session Secret:**
```bash
# Generate a random session secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Step 5: Database Schema Setup

```bash
# Push database schema (creates tables)
npm run db:push

# You should see output like:
# [✓] Changes applied successfully!
```

If you encounter issues:
```bash
# Check database connection
npm run check

# If connection fails, verify your DATABASE_URL in .env
```

### Step 6: Start the Development Server

```bash
# Start both frontend and backend
npm run dev

# You should see output like:
# 12:00:00 PM [vite] dev server running at:
# 12:00:00 PM [vite]   ➜  Local:   http://localhost:5000
# 12:00:00 PM [express] Server running on http://0.0.0.0:5000
```

### Step 7: Verify Installation

1. **Open your browser** and navigate to: `http://localhost:5000`

2. **You should see:**
   - SecureX homepage with hero section
   - Professional dark theme with red accents
   - Navigation working correctly
   - "Get Started Free" and "Watch Demo" buttons

3. **Test core functionality:**
   - Click "Get Started Free" → Should navigate to upload page
   - Try uploading a small audio file
   - Test audio recording (allow microphone permissions)
   - Check real-time updates

## 🛠️ Development Scripts

```bash
# Development server (hot reload)
npm run dev

# Type checking
npm run check

# Production build
npm run build

# Production server
npm start

# Database operations
npm run db:push        # Apply schema changes
```

## 🔧 Troubleshooting

### Common Issues and Solutions

#### Issue 1: Port Already in Use
```bash
# Error: EADDRINUSE: address already in use :::5000
# Solution: Kill the process or use different port

# Find process using port 5000
lsof -i :5000    # macOS/Linux
netstat -ano | findstr :5000    # Windows

# Kill the process
kill -9 <PID>    # macOS/Linux
taskkill /PID <PID> /F    # Windows
```

#### Issue 2: Database Connection Failed
```bash
# Error: connection to server failed
# Check these:

# 1. PostgreSQL is running
sudo systemctl status postgresql    # Linux
brew services list | grep postgresql    # macOS

# 2. Database exists
psql -U postgres -c "\l" | grep securex

# 3. Correct credentials in .env
cat .env | grep DATABASE_URL
```

#### Issue 3: Permission Denied (Database)
```bash
# Grant proper permissions
psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE securex TO securex_user;"
```

#### Issue 4: Node Version Mismatch
```bash
# Check Node version
node --version

# If version < 18, update Node.js
# Use Node Version Manager (nvm):
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
```

#### Issue 5: TypeScript Errors
```bash
# Clear TypeScript cache
rm -rf node_modules/.cache

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Run type check
npm run check
```

#### Issue 6: WebSocket Connection Issues
```bash
# Check if WebSocket is working
# Open browser console (F12) and look for:
# "WebSocket connected to SecureX Analysis Service"

# If not working, check firewall settings
# Windows: Allow Node.js through Windows Firewall
# macOS: System Preferences > Security & Privacy > Firewall
```

## 📁 File Structure for Development

```
securex/
├── client/src/
│   ├── components/           # React components
│   │   ├── ui/              # shadcn/ui components
│   │   ├── AudioRecorder.tsx
│   │   ├── AudioUpload.tsx
│   │   └── ...
│   ├── hooks/               # Custom hooks
│   ├── lib/                 # Utilities
│   ├── pages/               # Page components
│   └── main.tsx             # Entry point
├── server/
│   ├── index.ts             # Server entry
│   ├── routes.ts            # API routes
│   ├── storage.ts           # Database layer
│   └── vite.ts              # Vite integration
└── shared/
    └── schema.ts            # Shared types
```

## 🧪 Testing Your Setup

### Frontend Testing
1. Navigate to `http://localhost:5000`
2. Check console for errors (F12 → Console)
3. Test responsive design (toggle device toolbar)
4. Verify theme switching works
5. Test navigation between pages

### Backend Testing
1. Check server logs in terminal
2. Test API endpoints:
   ```bash
   # Health check
   curl -I http://localhost:5000/api
   # Should return: HTTP/1.1 200 OK
   ```

### Database Testing
```bash
# Connect to database
psql -U securex_user -d securex

# List tables
\dt

# Should show: users, sessions tables
```

### WebSocket Testing
1. Open browser console (F12)
2. Look for: "WebSocket connected to SecureX Analysis Service"
3. Test audio recording/upload for real-time updates

## 🚀 Ready for Development!

Once all steps are completed successfully, you'll have:

✅ Full-stack application running locally  
✅ Hot reload for development  
✅ Database connectivity  
✅ Real-time WebSocket communication  
✅ Type-safe development environment  
✅ Professional UI with dark/light themes  

### Next Steps
- Explore the codebase structure
- Check `design_guidelines.md` for UI standards
- Review the main `README.md` for API documentation
- Start developing your features!

## 🆘 Getting Help

If you encounter issues not covered in this guide:

1. Check the terminal output for specific error messages
2. Review browser console (F12) for frontend errors
3. Verify all prerequisites are correctly installed
4. Ensure database is running and accessible
5. Check that all environment variables are set correctly

For additional support, please create an issue in the repository with:
- Your operating system
- Node.js and npm versions
- Complete error messages
- Steps you've already tried

---

**Happy coding! 🎉**