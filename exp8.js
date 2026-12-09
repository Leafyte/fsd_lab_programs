const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/authDB");

// User Schema and Model
const User = mongoose.model("User", new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true }
}));

// Register
app.post("/auth/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (await User.findOne({ username }))
      return res.status(409).json({ message: "User exists" });

    const passwordHash = await bcrypt.hash(password, 10);
    await User.create({ username, passwordHash });

    res.status(201).json({ message: "Registered successfully" });

  } catch (err) {
    res.status(500).json({ message: "Registration failed" });
  }
});

// Login
app.post("/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
      return res.status(401).json({ message: "Invalid credentials" });

    res.status(200).json({ message: "Login successful" });

  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
});

// Start Server
app.listen(3000, () => console.log("Server running on port 3000"));

/*
node app.js
Wait for “Connected to MongoDB”.

1) Register – POST http://localhost:3000/auth/register

{
 "username": "rohith",
 "password": "rohith@123"
}
Expected response: User registered successfully.

2) Login with the correct password – POST http://localhost:3000/auth/login

{
 "username": "rohith",
 "password": "rohith@123"
}
Expected response: Login successful.

3) Login with a wrong password:

{
 "username": "rohith",
 "password": "wrong123"
}
Expected response: Invalid username or password.
*/
