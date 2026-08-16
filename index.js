require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY;

app.get('/api/key-check', (req, res) => {
  res.json({
    status: 'Success',
    usingApiKey: API_KEY ? 'Key active' : 'Key missing'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});