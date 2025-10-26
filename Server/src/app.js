const express = require('express');
const {connectDB} = require('./config/db');
const cors = require('cors');
require('dotenv').config();
const PORT = 3000
const app = express();
const todoRoutes = require('./routes/routes');

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', todoRoutes);

// Connect Database
connectDB().then(() => {
    console.log('Database connected successfully');

    // Start Server

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });

}).catch(err => {
    console.error('Database connection failed:', err);
});
