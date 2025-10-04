# MongoDB Setup Guide

This application requires MongoDB to be running. Here are three options to set it up:

## Option 1: Install MongoDB Locally (Recommended for Development)

### Windows Installation:

1. **Download MongoDB Community Server:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select Windows, Version 8.0 (current), Package: MSI
   - Download and run the installer

2. **Install MongoDB:**
   - Run the downloaded MSI file
   - Choose "Complete" installation
   - Install MongoDB as a Service (recommended)
   - Install MongoDB Compass (GUI tool)

3. **Start MongoDB Service:**
   ```powershell
   # Start MongoDB service
   net start MongoDB
   
   # Or start manually if not installed as service
   mongod --dbpath="C:\data\db"
   ```

4. **Verify Installation:**
   ```powershell
   # Connect to MongoDB
   mongo
   ```

### macOS Installation:

```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community@8.0

# Start MongoDB
brew services start mongodb/brew/mongodb-community@8.0
```

### Linux Installation:

```bash
# Ubuntu/Debian
sudo apt-get install -y mongodb

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Option 2: Use MongoDB Atlas (Cloud Database)

1. **Create Free Account:**
   - Visit: https://www.mongodb.com/atlas
   - Sign up for a free account

2. **Create Cluster:**
   - Create a new cluster (free tier available)
   - Choose a region close to you
   - Wait for cluster to be created

3. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string

4. **Update .env file:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/productdb
   PORT=3000
   NODE_ENV=development
   ```

## Option 3: Use Docker

```bash
# Pull and run MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Stop container
docker stop mongodb

# Start container
docker start mongodb
```

## Troubleshooting

### Common Issues:

1. **Connection Refused Error:**
   - Make sure MongoDB service is running
   - Check if port 27017 is available
   - Verify connection string in .env file

2. **Authentication Error:**
   - Check username/password in connection string
   - Ensure user has proper permissions

3. **Database Path Error:**
   - Create data directory: `mkdir -p /data/db` (Linux/Mac) or `C:\data\db` (Windows)
   - Ensure proper permissions

### Quick Start Commands:

```powershell
# Windows - Start MongoDB
net start MongoDB

# Check if MongoDB is running
tasklist /FI "IMAGENAME eq mongod.exe"

# Connect to MongoDB shell
mongo

# Show databases
show dbs
```

After MongoDB is running, restart the application:

```bash
npm run dev
```

The application will be available at: http://localhost:3000