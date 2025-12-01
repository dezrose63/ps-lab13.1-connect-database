// Load environment variables
require("dotenv").config();

const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();

// Port (can be set in .env or default to 3001)
const PORT = process.env.PORT || 3001;

// Get Mongo URI from environment variables
const uri = process.env.MONGO_URI;

// Create a MongoClient instance (we’ll reuse this)
const client = new MongoClient(uri);

// Helper: connect to the database (and reuse connection)
async function connectToDatabase() {
  if (!client.topology || !client.topology.isConnected()) {
    await client.connect();
    console.log("Connected to MongoDB Atlas");
  }
  return client.db(); // Uses the default DB from your connection string
}

// GET / route
app.get("/", async (req, res) => {
  try {
    // Try to connect (or reuse existing connection)
    await connectToDatabase();

    // If we got here, connection worked
    res.json({ message: "Successfully connected to the database!" });
  } catch (error) {
    console.error("Failed to connect to the database:", error.message);
    res
      .status(500)
      .json({ message: "Failed to connect to the database." });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});