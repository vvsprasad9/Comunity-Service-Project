const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const cors = require('cors'); // <--- 1. IMPORT
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware.js');

// Import ALL routes
const userRoutes = require('./routes/userRoutes.js');
const resourceRoutes = require('./routes/resourceRoutes.js');
const trainingRoutes = require('./routes/trainingRoutes.js');
const rentRoutes = require('./routes/rentRoutes.js');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// --- 2. ADD CORS MIDDLEWARE ---
// This allows your frontend (at port 5500) to talk to your backend (at port 5000)
app.use(cors({
  origin: 'http://127.0.0.1:5500', // Allow your Live Server origin
  credentials: true // Allow cookies to be sent
}));


// Init Middleware (ONCE)
app.use(express.json()); // for raw JSON
app.use(express.urlencoded({ extended: true })); // for form data
app.use(cookieParser()); // for parsing cookies

// --- API Routes (ONCE) ---
app.use('/api/users', userRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/trainings', trainingRoutes);
app.use('/api/rentals', rentRoutes);

// A simple test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// --- Error Handling Middleware (ONCE) ---
app.use(notFound);
app.use(errorHandler);

// --- Start Server (ONCE) ---
const PORT = process.env.PORT || 5000;

app.listen(
  PORT,
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`)
);

