const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/authDB');

const User = mongoose.model('User', new mongoose.Schema({
  username: String,
  password: String
}));

app.post('/register', async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);
  await User.create({ username: req.body.username, password: hash });
  res.send('Registration successful');
});

app.post('/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username });

  if (user && await bcrypt.compare(req.body.password, user.password))
    res.send('Login successful');
  else
    res.status(401).send('Invalid username or password');
});

app.get('/', (req, res) => res.send('Authentication API'));

app.listen(3000, () => console.log('Server running on port 3000'));

// ===http://localhost:3000/register===
// ===http://localhost:3000/login===

/*
node app.js
Wait for “Connected to MongoDB”.

1) Register – POST http://localhost:3000/register

{
 "username": "rohith",
 "password": "rohith@123"
}
Expected response: User registered successfully.

2) Login with the correct password – POST http://localhost:3000/login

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
