# PING/PONG Frontend

A modern React frontend application for interacting with the PING/PONG backend service. Built with React, TypeScript, Material-UI, and Vite.

## Features

- 🎯 Send PING messages to the backend server
- 📨 Receive real-time PONG responses via Server-Sent Events (SSE)
- 🎨 Beautiful Material-UI design with gradient backgrounds
- 🔌 Automatic reconnection on connection loss
- 📱 Responsive design for all screen sizes
- ⚡ Fast development with Vite and hot module replacement
- 📝 Full message history with timestamps

## Prerequisites

- Node.js 18+ and npm/yarn
- Backend server running on `localhost:3001`

## Installation

```bash
cd client
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Building

Build the application for production:

```bash
npm run build
```

The compiled files will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Configuration

Create a `.env.local` file to customize the API URL:

```env
VITE_API_URL=http://localhost:3001
```

## Project Structure

```
src/
├── main.tsx       # Application entry point
├── App.tsx        # Main application component
└── App.css        # Styling
```

## How It Works

1. **SSE Connection**: On mount, the app establishes a Server-Sent Events connection to the `/ping/pong` endpoint
2. **Sending Messages**: Click the "Send PING" button or press Enter to send a message to `/ping` POST endpoint
3. **Receiving Responses**: PONG messages are received in real-time from the SSE stream
4. **Connection Status**: A chip in the header indicates the SSE connection status
5. **Auto-reconnect**: If the connection drops, the app automatically attempts to reconnect every 3 seconds

## Technologies Used

- **React 18**: Modern UI library with hooks
- **TypeScript**: Type-safe JavaScript
- **Material-UI (MUI)**: Comprehensive component library
- **Vite**: Fast build tool and dev server
- **Axios**: HTTP client for API requests
- **Emotion**: CSS-in-JS for styling

## API Integration

### Send PING

```
POST /ping
Body: { "message": "your message" }
```

### Subscribe to PONG (SSE)

```
GET /ping/pong
Response: Server-Sent Events stream
```

## License

MIT
