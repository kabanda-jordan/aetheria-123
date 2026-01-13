const dotenv = require('dotenv');
const http = require('http');
const connectDB = require('./config/db');
const app = require('./app');
const WebSocketServer = require('./config/websocket');

dotenv.config();

// Connect to Database
connectDB();

const PORT = process.env.PORT || 5000;

// Create HTTP server
const httpServer = http.createServer(app);

// Initialize WebSocket server
const wsServer = new WebSocketServer(httpServer);

// Attach WebSocket instance to app for use in controllers
app.set('wsServer', wsServer);

httpServer.listen(PORT, () => {
    console.log(`🚀 Node.js SaaS Backend Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`🔗 API Endpoint: http://localhost:${PORT}/api`);
    console.log(`⚡ WebSocket Server: ws://localhost:${PORT}`);
});

