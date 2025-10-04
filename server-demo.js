const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const app = express();

// Check if we should use MongoDB or Memory DB
const useMemoryDB = process.env.USE_MEMORY_DB === 'true' || process.argv.includes('--memory');

let productRoutes;
if (useMemoryDB) {
    console.log('🧠 Using Memory Database for demo purposes');
    productRoutes = require('./routes/products-memory');
} else {
    console.log('🍃 Using MongoDB database');
    // Connect to MongoDB
    const mongoose = require('mongoose');
    const connectDB = async () => {
        try {
            const conn = await mongoose.connect(process.env.MONGODB_URI, {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            });
            console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        } catch (error) {
            console.error('❌ Database connection error:', error.message);
            console.log('🔄 Falling back to Memory Database...');
            process.env.USE_MEMORY_DB = 'true';
            return false;
        }
    };
    
    // Try to connect to MongoDB, fallback to memory if failed
    connectDB().then(success => {
        if (success === false) {
            productRoutes = require('./routes/products-memory');
        } else {
            productRoutes = require('./routes/products');
        }
    });
    
    productRoutes = require('./routes/products');
}

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan('combined'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/products', productRoutes);

// Serve the main HTML file for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
    });
});

// Handle 404 errors
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 Visit: http://localhost:${PORT}`);
    
    if (useMemoryDB) {
        console.log('💡 Demo Mode: Using in-memory database');
        console.log('💡 Data will reset when server restarts');
        console.log('💡 To use MongoDB, see MONGODB_SETUP.md');
    }
});