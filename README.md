# Pooyapally Boys Chat Box

A beautiful real-time chat application using Socket.io for the Pooyapally boys to chat from different houses and laptops.

## Features
- 💬 **Instant real-time messaging** - Messages appear instantly for all users
- 👥 **See who's online** - Live user list updates
- ⌨️ **Typing indicators** - See when friends are typing
- 🎨 **Beautiful purple gradient design**
- ⏰ **Message timestamps**
- 📱 **Responsive design**
- 🔒 **No external accounts needed** - Just run and share!

## Quick Start

### 1. Install Node.js
- Download from [nodejs.org](https://nodejs.org/)
- Choose the LTS (Long Term Support) version
- Install with default settings

### 2. Install Dependencies
Open PowerShell in the ChatApp folder and run:
```powershell
npm install
```

### 3. Start the Server
```powershell
npm start
```

You'll see:
```
🚀 Chat server running on http://localhost:3000
Share this with friends to chat together!
```

### 4. Open the Chat
- Open your browser and go to `http://localhost:3000`
- Enter your name and start chatting!

## Sharing with Friends

### Option 1: Same WiFi Network (Easiest)
1. Find your local IP address:
   ```powershell
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., `192.168.1.100`)

2. Share with friends: `http://YOUR_IP:3000`
   Example: `http://192.168.1.100:3000`

### Option 2: Different Networks (Using ngrok - Free)
1. Download [ngrok](https://ngrok.com/download)
2. Run your chat server: `npm start`
3. In another terminal, run:
   ```powershell
   ngrok http 3000
   ```
4. Share the ngrok URL with friends (e.g., `https://abc123.ngrok.io`)

### Option 3: Deploy Online (Free Hosting)

#### Deploy to Render (Free)
1. Push your code to GitHub
2. Go to [render.com](https://render.com)
3. Create a new "Web Service"
4. Connect your GitHub repo
5. Use these settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Deploy and share the URL!

#### Deploy to Railway (Free)
1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repo
4. Railway auto-detects settings
5. Share the generated URL!

## Development Mode

For development with auto-restart on file changes:
```powershell
npm run dev
```

## Files
- `server.js` - Node.js server with Socket.io
- `chat.html` - Main HTML file with the UI
- `chat.js` - Client-side JavaScript
- `package.json` - Node.js dependencies
- `README.md` - This file

## Troubleshooting
- **Can't connect?** Make sure the server is running (`npm start`)
- **Friends can't join?** Check firewall settings or use ngrok
- **Port 3000 busy?** Change PORT in server.js or set environment variable

Enjoy chatting! 💬
