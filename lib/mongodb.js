import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL;
if (!MONGODB_URL) {
  throw new Error("MONGODB_URL has a problem");
}

let isConnected = false;

async function dbConnect() {
  if (isConnected) return;
  try {
    const db = await mongoose.connect(MONGODB_URL);
    isConnected = db.connections[0].readyState;
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error", err);
    throw err;
  }
}

export default dbConnect;