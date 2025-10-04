@echo off
echo 🚀 ProductHub - Quick MongoDB Setup for Windows
echo.

echo 🔍 Checking if MongoDB is installed...
where mongod >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ MongoDB is not installed or not in PATH
    echo.
    echo 📥 Please install MongoDB Community Server:
    echo 1. Visit: https://www.mongodb.com/try/download/community
    echo 2. Download Windows MSI installer
    echo 3. Run installer and choose "Complete" setup
    echo 4. Install as Windows Service
    echo.
    echo After installation, run this script again.
    pause
    exit /b 1
)

echo ✅ MongoDB is installed!
echo.

echo 🔧 Creating data directory...
if not exist "C:\data\db" (
    mkdir "C:\data\db"
    echo ✅ Created C:\data\db directory
) else (
    echo ✅ Data directory already exists
)

echo.
echo 🚀 Starting MongoDB service...
net start MongoDB >nul 2>nul
if %errorlevel% neq 0 (
    echo ⚠️ MongoDB service not found, starting manually...
    echo Starting mongod process...
    start "MongoDB" mongod --dbpath="C:\data\db"
    timeout /t 3 >nul
) else (
    echo ✅ MongoDB service started
)

echo.
echo 🧪 Testing connection...
node check-mongodb.js
if %errorlevel% eq 0 (
    echo.
    echo 🌱 Adding sample data...
    node seed.js
    echo.
    echo 🎉 Setup complete! Starting the application...
    echo 🌐 The application will open at: http://localhost:3000
    echo.
    npm run dev
) else (
    echo.
    echo ❌ MongoDB connection failed. Please check the setup.
    echo See MONGODB_SETUP.md for detailed instructions.
    pause
)