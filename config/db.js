import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/Backend");

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("Database connection error:", error);
    process.exit(1);
  }
};

export default connectDB;