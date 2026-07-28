require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const cors = require('cors');
const http = require('http');
const { initializeWebSockets } = require('./services/websockets.js');
const authRoutes = require('./routes/authRoutes');
const roomRoutes = require('./routes/roomRoutes');
const messageRoutes = require('./routes/messageRoutes');
const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middlewares/errorHandler.js');
const path = require('path')

const app = express();

// Start the server
const server = http.createServer(app);
const io = initializeWebSockets(server);

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || '*'
}));
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use((req, res, next) => {
    req.io = io
    next()
})


// Basic Routes
app.get('/', (req, res) => {
    res.json('Backend is working. You are on index page.');
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Homin backend is running!' });
});

// Main Routes
app.use('/api/auth', authRoutes);
app.use('/api/room', roomRoutes)
app.use('/api/message', messageRoutes)
app.use('/api/user', userRoutes)



// Error Handler
app.use(errorHandler);


const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
