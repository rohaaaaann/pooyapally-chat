// Socket.io Chat Application
let socket = io();
let currentUser = "";
let typingTimer;

// Join the chat
function joinChat() {
    const username = document.getElementById('usernameInput').value.trim();
    
    if (username === "") {
        alert("Please enter your name!");
        return;
    }
    
    currentUser = username;
    
    // Emit join event to server
    socket.emit('join', username);
    
    // Hide setup screen and show chat
    document.getElementById('userSetup').classList.add('hidden');
    document.getElementById('chatScreen').classList.remove('hidden');
    
    document.getElementById('messageInput').focus();
}

// Send a message
function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const messageText = messageInput.value.trim();
    
    if (messageText === "") {
        return;
    }
    
    // Emit message to server
    socket.emit('send-message', {
        user: currentUser,
        text: messageText
    });
    
    messageInput.value = "";
    messageInput.focus();
    
    // Stop typing indicator
    socket.emit('stop-typing');
}

// Display a single message
function displayMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = message.user === currentUser ? 'message my-message' : 'message other-message';
    
    if (message.system) {
        messageDiv.innerHTML = `
            <div class="message-content" style="background: #e0e0e0; color: #666; font-style: italic; text-align: center; max-width: 80%;">
                ${escapeHtml(message.text)}
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-header">${escapeHtml(message.user)}</div>
            <div class="message-content">${escapeHtml(message.text)}</div>
            <div class="message-time">${message.timestamp}</div>
        `;
    }
    
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Socket.io event listeners
socket.on('receive-message', (message) => {
    displayMessage(message);
});

socket.on('user-joined', (data) => {
    displayMessage({
        text: `${data.username} joined the chat`,
        system: true
    });
    updateOnlineUsers(data.users);
});

socket.on('user-left', (data) => {
    displayMessage({
        text: `${data.username} left the chat`,
        system: true
    });
    updateOnlineUsers(data.users);
});

socket.on('user-typing', (username) => {
    showTypingIndicator(username);
});

socket.on('user-stop-typing', () => {
    hideTypingIndicator();
});

// Typing indicator functions
let typingIndicator = null;

function showTypingIndicator(username) {
    hideTypingIndicator();
    
    const chatMessages = document.getElementById('chatMessages');
    typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.id = 'typingIndicator';
    typingIndicator.innerHTML = `
        <div style="color: #666; font-style: italic; font-size: 14px; padding: 10px;">
            ${escapeHtml(username)} is typing...
        </div>
    `;
    
    chatMessages.appendChild(typingIndicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
    typingIndicator = null;
}

// Update online users list
function updateOnlineUsers(usersList) {
    const usersElement = document.getElementById('usersList');
    usersElement.textContent = usersList.join(', ') || 'No users online';
}

// Handle Enter key press
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    } else {
        // Emit typing event
        socket.emit('typing', currentUser);
        
        // Clear previous timer
        clearTimeout(typingTimer);
        
        // Set timer to stop typing after 1 second of inactivity
        typingTimer = setTimeout(() => {
            socket.emit('stop-typing');
        }, 1000);
    }
}

// Handle username input Enter key
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('usernameInput').addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            joinChat();
        }
    });
});
