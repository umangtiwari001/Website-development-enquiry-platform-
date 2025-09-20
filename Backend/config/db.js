import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); 

const URL = process.env.MONGODB_URL;

const connectDb = async () => {
    try {
        console.log("👉 MongoDB URL from db.js:", URL);
        await mongoose.connect(URL);
        console.log("✅ Database connected successfully!");
    } catch (error) {
        console.error("❌ Database connection failed:", error.message);
    }
};

export default connectDb;



