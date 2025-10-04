const mongoose = require('mongoose');
require('dotenv').config();

console.log('🔍 Checking MongoDB connection...');
console.log(`📍 Connection URI: ${process.env.MONGODB_URI}`);

async function checkMongoDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000
    });
    
    console.log('✅ MongoDB is running and accessible!');
    console.log(`📊 Connected to: ${mongoose.connection.name || 'default database'}`);
    
    // Test a simple operation
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📋 Available collections: ${collections.length}`);
    
    await mongoose.disconnect();
    console.log('🎉 MongoDB check completed successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ MongoDB Connection Failed!');
    console.error(`💥 Error: ${error.message}`);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n🔧 Troubleshooting Tips:');
      console.log('1. Make sure MongoDB is installed and running');
      console.log('2. Windows: Run "net start MongoDB" in PowerShell as Administrator');
      console.log('3. macOS: Run "brew services start mongodb/brew/mongodb-community"');
      console.log('4. Linux: Run "sudo systemctl start mongod"');
      console.log('5. Check if port 27017 is available');
      console.log('6. See MONGODB_SETUP.md for detailed instructions');
    } else if (error.message.includes('authentication')) {
      console.log('\n🔐 Authentication Issue:');
      console.log('Check your username and password in the connection string');
    }
    
    process.exit(1);
  }
}

checkMongoDB();