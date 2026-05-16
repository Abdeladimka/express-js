const express = require('express');
const path = require('path');

const app = express();

// Middleware
const workingHours = require('./middleware/workingHours');

// Template engine
app.set('view engine', 'ejs');

// Static files
app.use(express.static('public'));

// Use middleware for all routes
app.use(workingHours);

// Routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});