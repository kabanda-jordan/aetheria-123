const { Server } = require('socket.io');

class WebSocketServer {
    constructor(httpServer) {
        this.io = new Server(httpServer, {
            cors: {
                origin: process.env.CLIENT_URL || 'http://localhost:5173',
                methods: ['GET', 'POST']
            }
        });

        this.setupEventHandlers();
    }

    setupEventHandlers() {
        this.io.on('connection', (socket) => {
            console.log(`✅ WebSocket client connected: ${socket.id}`);

            // Handle user joining their personal room
            socket.on('join:user', (userId) => {
                socket.join(`user:${userId}`);
                console.log(`User ${userId} joined their room`);
            });

            // Handle dashboard join
            socket.on('join:dashboard', () => {
                socket.join('dashboard');
                console.log(`Client ${socket.id} joined dashboard room`);
            });

            socket.on('disconnect', () => {
                console.log(`❌ Client disconnected:  ${socket.id}`);
            });
        });
    }

    // Emit notification to all dashboard clients
    emitToDashboard(event, data) {
        this.io.to('dashboard').emit(event, data);
    }

    // Emit notification to specific user
    emitToUser(userId, event, data) {
        this.io.to(`user:${userId}`).emit(event, data);
    }

    // Emit notification to all connected clients
    emitToAll(event, data) {
        this.io.emit(event, data);
    }

    // Emit product update notifications
    notifyProductCreated(product, userId) {
        this.emitToDashboard('product:created', {
            product,
            message: `New product "${product.name}" created`,
            timestamp: new Date()
        });
    }

    notifyProductUpdated(product, userId) {
        this.emitToDashboard('product:updated', {
            product,
            message: `Product "${product.name}" updated`,
            timestamp: new Date()
        });
    }

    notifyProductDeleted(productId, productName) {
        this.emitToDashboard('product:deleted', {
            productId,
            message: `Product "${productName}" archived`,
            timestamp: new Date()
        });
    }

    // Emit inventory alerts
    notifyLowStock(product) {
        this.emitToDashboard('inventory:low_stock', {
            product,
            message: `⚠️ Low stock alert: ${product.name}`,
            timestamp: new Date()
        });
    }

    // Emit analytics updates
    notifyAnalyticsUpdate(analytics) {
        this.emitToDashboard('analytics:update', analytics);
    }

    // Emit activity log entry
    notifyActivity(activity) {
        this.emitToDashboard('activity:new', activity);
    }
}

module.exports = WebSocketServer;
