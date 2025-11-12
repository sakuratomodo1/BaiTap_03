import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const DB_URL = process.env.DB_URL;

if (!DB_URL) {
    console.error("DB_URI is not defined in .env. Exiting...");
    process.exit(1);
}

export const connectDB = async () => {
    try {
        await mongoose.connect(DB_URL);
        console.log("MongoDB Connected");
    } catch (err) {
        const error = err as Error;
        console.error("DB connection failed:", error.message);
        process.exit(1);
    }
};