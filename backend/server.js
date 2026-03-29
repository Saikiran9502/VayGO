const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Basic health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Vaygo Backend is running!' });
});

// Mock Route for optimized trips (to connect to Admin frontend later)
app.get('/api/routes', (req, res) => {
  res.json({
    routes: [
      { id: 'R1', vehicles: 4, status: 'Active' },
      { id: 'R2', vehicles: 2, status: 'Pending Demand' }
    ]
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
