var express = require('express');
const session = require('express-session');

var app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Session Configuration
app.use(session({
  secret: 'vvce',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 60000, httpOnly: true }
}));

// Login Route
app.get('/login', (req, res) => {
  req.session.user = 'Admin';
  res.send('Logged in');
});

// Home Route – Visit Counter
app.get('/', (req, res) => {
  if (!req.session.user)
    return res.send('Please login');

  req.session.count = (req.session.count || 0) + 1;
  res.send('Visits: ' + req.session.count);
});

// Logout Route
app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.send('Logged out');
  });
});

module.exports = app;

//http://localhost:3000/    please login
//http://localhost:3000/login  logged in
//http://localhost:3000/       vists:1 tap to increase
//http://localhost:3000/logout logged out
//http://localhost:3000/      please login