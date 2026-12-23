var express = require('express');
const jwt = require('jsonwebtoken');

var app = express();
var secret = 'vvce';

// Middleware to read JSON request data
app.use(express.json());

// Login Route - Generate JWT Token
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === '1234') {
    const token = jwt.sign(
      { username: username },
      secret,
      { expiresIn: '1h' }
    );

    res.json({ token: token });
  } else {
    res.status(401).send('Invalid credentials');
  }
});

// Home Route - Verify JWT Token
app.get('/home', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];

  try {
    const user = jwt.verify(token, secret);
    res.send('Welcome ' + user.username);
  } catch (err) {
    res.status(401).send('Invalid or expired token');
  }
});

module.exports = app;