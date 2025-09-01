import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import morgan from 'morgan';
import { fileURLToPath } from 'url';

// Replicate __dirname functionality in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing

// Use morgan for request logging in the 'dev' format for colorful, developer-friendly output
app.use(morgan('dev'));

app.use(express.json()); // To parse JSON bodies

// Serve static files from the 'frontend' directory
app.use(express.static(path.join(__dirname, 'frontend')));

// API Endpoint to get transaction data
app.get('/api/transactions', (req, res) => {
  // Mock data for demonstration
  const transactions = [
    { id: 1, from: 'C123', to: 'C456', amount: 50000, risk: 'high' },
    { id: 2, from: 'C789', to: 'C101', amount: 150, risk: 'low' },
    { id: 3, from: 'C112', to: 'C131', amount: 95000, risk: 'high' },
    { id: 4, from: 'C415', to: 'C161', amount: 2000, risk: 'low' },
    { id: 5, from: 'C718', to: 'C192', amount: 75000, risk: 'high' },
    { id: 6, from: 'C202', to: 'C212', amount: 500, risk: 'low' },
  ];
  res.json(transactions);
});

// The 'catch-all' handler: for any request that doesn't
// match one above, send back the main index.html file.
// This is essential for Single Page Applications (SPAs).
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

server.on('error', (error) => {
  if (error.syscall !== 'listen') {
    throw error;
  }

  // handle specific listen errors with friendly messages
  switch (error.code) {
    case 'EACCES':
      console.error(`Port ${PORT} requires elevated privileges`);
      process.exit(1);
    case 'EADDRINUSE':
      console.error(`Port ${PORT} is already in use. Please stop the conflicting process or use a different port.`);
      process.exit(1);
    default:
      throw error;
  }
});