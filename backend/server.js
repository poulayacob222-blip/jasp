const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');
const sequelize = require('./config/db');
const os = require('os');

const path = require('path');
const morgan = require('morgan');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors()); // Allow frontend to communicate with backend
app.use(express.json()); // Parse JSON request bodies
app.use(morgan('dev')); // Log requests to console
app.use(express.static(path.join(__dirname, '../')));

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api', orderRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error', error: err.message });
});

// Database Connection & Server Start
sequelize.authenticate()
  .then(() => {
    console.log('SQLite Database Connected successfully');
    // Sync models (automatically updates tables to match models)
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('Database synced');
    
    // Start server on 0.0.0.0 to allow mobile access
    const PORT = process.env.PORT || 5000;
    
    // Function to get local IP
    const getLocalIp = () => {
      const interfaces = os.networkInterfaces();
      for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
          if (iface.family === 'IPv4' && !iface.internal) {
            return iface.address;
          }
        }
      }
      return 'localhost';
    };

    const localIp = getLocalIp();

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`-----------------------------------------------`);
      console.log(`🚀 JASP Backend is running!`);
      console.log(`🏠 Local:  http://localhost:${PORT}`);
      console.log(`📱 Mobile: http://${localIp}:${PORT}`);
      console.log(`-----------------------------------------------`);
      console.log(`Note: Ensure your mobile and PC are on the same WiFi.`);
    });
  })
  .catch((err) => {
    console.error('Database connection error:', err);
  });
