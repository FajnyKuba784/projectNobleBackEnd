const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1"]);
const { MongoClient } = require("mongodb");
require("dotenv").config();
let db;

async function connectDB() {
  try {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    db = client.db("noble");
    console.log("Połączono z MongoDB Atlas");
    return db;
  } catch (error) {
    console.error("Błąd połączenia z bazą:", error);
    process.exit(1);
  }
}

function getDB() {
  return db;
}

module.exports = { connectDB, getDB };
