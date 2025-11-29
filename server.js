const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(__dirname));

// Serve the chat.html file at the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'chat.html'));
});

// Store online users
let onlineUsers = new Map();

// Socket.io connection handling
io.on('connection', (socket) => {
    console.log('New user connected:', socket.id);

    // User joins chat
    socket.on('join', (username) => {
        onlineUsers.set(socket.id, username);
        
        // Notify all users
        io.emit('user-joined', {
            username: username,
            users: Array.from(onlineUsers.values())
        });
        
        console.log(`${username} joined the chat`);
    });

    // Handle new messages
    socket.on('send-message', (data) => {
        const message = {
            user: data.user,
            text: data.text,
            timestamp: new Date().toLocaleTimeString(),
            timestampMs: Date.now()
        };
        
        // Broadcast message to all clients
        io.emit('receive-message', message);
    });

    // User disconnects
    socket.on('disconnect', () => {
        const username = onlineUsers.get(socket.id);
        
        if (username) {
            onlineUsers.delete(socket.id);
            
            // Notify all users
            io.emit('user-left', {
                username: username,
                users: Array.from(onlineUsers.values())
            });
            
            console.log(`${username} left the chat`);
        }
    });

    // Typing indicator
    socket.on('typing', (username) => {
        socket.broadcast.emit('user-typing', username);
    });

    socket.on('stop-typing', () => {
        socket.broadcast.emit('user-stop-typing');
    });
});

server.listen(PORT, () => {
    console.log(`🚀 Pooyapally Boys Chat Box running on http://localhost:${PORT}`);
    console.log(`Share this with the boys to chat together!`);
});
