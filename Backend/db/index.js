import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
    if (isConnected) {
        console.log("♻️ Reusing existing MongoDB connection");
        return;
    }

    const uri = process.env.MONGODB_URL || process.env.MONGODB_URI;

    if (!uri) {
        console.error("❎ MongoDB connection FAILED: MONGODB_URL is not set");
        process.exit(1);
    }

    try {
        const conn = await mongoose.connect(uri, {
            maxPoolSize: 10,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        isConnected = conn.connections[0].readyState === 1;
        console.log(`✅ MongoDB connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("❎ MongoDB connection FAILED", error);
        process.exit(1);
    }
};

export default connectDB;