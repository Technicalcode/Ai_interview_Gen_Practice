const mongoose = require("mongoose"); // database se connect kra iss file me

let connectionPromise = null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (connectionPromise) {
        return connectionPromise;
    }

    try {
        const mongoUrl = process.env.MONGO_DB || process.env.mango_url;

        if (!mongoUrl) {
            throw new Error("Missing MongoDB connection string. Set MONGO_DB in server/.env.");
        }

        connectionPromise = mongoose.connect(mongoUrl);
        const conn = await connectionPromise;
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        connectionPromise = null;
        console.error(`Error: ${error.message}`);
        throw error;
    }
};

module.exports = connectDB;
