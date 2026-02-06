const mongoose = require('mongoose');
const dbConfig = require('./db.conf');

const connectDB = async () => {
    try {
        await mongoose.connect(dbConfig.url);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
    }
};

const disconnectDB = async () => {
    try {
        await mongoose.disconnect();
        console.log('MongoDB disconnected successfully');
    } catch (error) {
        console.error('Database disconnection error:', error);
    }
};

module.exports = { connectDB, disconnectDB };