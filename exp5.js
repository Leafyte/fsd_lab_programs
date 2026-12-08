const express = require("express");
const { body, validationResult } = require("express-validator");

const app = express();
app.use(express.json());

app.post("/user/register", [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Invalid email format"),
  body("age").isInt({ min: 18 }).withMessage("Age must be at least 18")
], (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  res.send("Validation Successful");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

/*
node app.js
Postman: POST http://localhost:3000/user/register

Valid JSON:

{
 "name": "John",
 "email": "john@gmail.com",
 "age": 25
}
Expected response: Validation Successful

Invalid JSON:

{
 "name": "",
 "email": "abc",
 "age": 15
}
Expected response: a 400 response containing these validation messages:

• Name is required
• Invalid email format
• Age must be at least 18
*/
