const express = require("express");
const app = express();

// Middleware: prints the request method and URL
const logger = (req, res, next) => {
  console.log("Method:", req.method);
  console.log("URL:", req.url);
  next();
};

// Apply logger to student-related routes
app.use("/college/students", logger);

// Student home
app.get("/college/students", (req, res) => {
  res.send("Student Home Page");
});

// Student profile routes
app.get("/college/students/profile/view", (req, res) => {
  res.send("Student Profile View Page");
});

app.get("/college/students/profile/:id", (req, res) => {
  res.send("Student Profile ID: " + req.params.id);
});

// Marks routes
app.get("/college/marks/view", (req, res) => {
  res.send("Student Marks View Page");
});

app.get("/college/marks/:id", (req, res) => {
  res.send("Marks of Student ID: " + req.params.id);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
/*
node app.js
• GET http://localhost:3000/college/students → Student Home Page
• GET http://localhost:3000/college/students/profile/view → Student Profile View Page
• GET http://localhost:3000/college/students/profile/123 → Student Profile ID: 123
• GET http://localhost:3000/college/marks/view → Student Marks View Page
• GET http://localhost:3000/college/marks/123 → Marks of Student ID: 123
*/
