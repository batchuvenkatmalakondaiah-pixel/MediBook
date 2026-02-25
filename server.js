const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files (CSS, JS, HTML)
app.use(express.static(path.join(__dirname)));

// Serve index.html for root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve HTML files for routes
app.get('/specialties', (req, res) => {
  res.sendFile(path.join(__dirname, 'specialties.html'));
});

app.get('/appointment', (req, res) => {
  res.sendFile(path.join(__dirname, 'appointment.html'));
});

app.get('/payment', (req, res) => {
  res.sendFile(path.join(__dirname, 'payment.html'));
});

app.get('/success', (req, res) => {
  res.sendFile(path.join(__dirname, 'success.html'));
});

app.get('/doctors', (req, res) => {
  res.sendFile(path.join(__dirname, 'doctors.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ MediBook server running at http://localhost:${PORT}`);
});
