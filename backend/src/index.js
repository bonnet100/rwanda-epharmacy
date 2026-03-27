const express = require('express');
const http = require('http');
const cors = require('cors');
require('dotenv').config();
const { initializeDatabase } = require('./config/schema');
const { setSocket } = require('./config/socket');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// 1. Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Import Routes
const authRoutes = require('./routes/auth');
const patientRoutes = require('./routes/patient');
const pharmacyRoutes = require('./routes/pharmacy');
const governmentRoutes = require('./routes/government');
const insuranceRoutes = require('./routes/insurance');
const medicineRoutes = require('./routes/medicine'); // Added for Medicine Management

// 3. Register API Routes
app.use('/api/auth', authRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/pharmacy', pharmacyRoutes);
app.use('/api/government', governmentRoutes);
app.use('/api/insurance', insuranceRoutes);
app.use('/api/medicines', medicineRoutes); // Added to handle /api/medicines requests

// 4. Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Rwanda E-Pharmacy API is running',
    location: 'Musanze, Rwanda'
  });
});

// 5. Socket.io Setup
const { Server } = require('socket.io');
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

setSocket(io);

io.on('connection', (socket) => {
  console.log('⚡ Socket client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('⚡ Socket client disconnected:', socket.id);
  });
});

// 6. Initialize Database and Start Server
async function startServer() {
  try {
    // This runs the "Perfect Sync" logic from your schema.js
    await initializeDatabase();

    server.listen(PORT, () => {
      console.log('---');
      console.log(`✓ Server running on http://localhost:${PORT}`);
      console.log('✓ Socket.io active');
      console.log('✓ Medicine Routes Linked');
      console.log('✓ API Documentation: See README.md');
      console.log('---');
    });
  } catch (error) {
    console.error('CRITICAL: Failed to start server:', error);
    process.exit(1);
  }
}

startServer();