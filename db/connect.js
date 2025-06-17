// db/connect.js
const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db("group-study-db");

    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1); 
  }
}

function getDB() {
  if (!db) throw new Error("DB not initialized. Call connectDB first.");
  return db;
}

module.exports = { connectDB, getDB };
