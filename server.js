const express = require("express");
// const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
require("dotenv").config({});



const port = process.env.Port || 8000
const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));




const User = require("./models/user");
const connectDb = require("./config/db");

// Create user
app.post("/api/users", async (req, res) => {
  try {
    // update updatedAt before save
    if(req.body) req.body.updatedAt = new Date();
    const user = new User(req.body);
    await user.save();
    res.json({ message: "User saved successfully!" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fallback to index
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});




app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}` )
    connectDb()
})
