# EMCP Baseline - NestJS Backend + React Frontend

A production-ready full-stack application with NestJS backend, React frontend, Redis messaging, and Docker containerization.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Running with Docker Compose](#running-with-docker-compose)
- [Running Services Separately](#running-services-separately)
- [Testing](#testing)
- [Architecture](#architecture)
- [Contributing](#contributing)

## Prerequisites

- [Node.js](https://nodejs.org/) (v22 or higher recommended)
- [npm](https://www.npmjs.com/)
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

## Project Structure

```
.
├── server/                 # NestJS backend service
│   ├── src/
│   │   ├── common/        # Shared utilities, config, enums
│   │   ├── core/          # Core module
│   │   ├── health/        # Health check endpoints
│   │   ├── ping/          # PING/PONG endpoints
│   │   └── redis/         # Redis integration
│   ├── test/              # Test files
│   └── package.json
│
├── client/                # React frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/    # Reusable UI components
│   │   │   ├── pages/         # Page components
│   │   │   ├── hooks/         # Custom React hooks
│   │   │   └── types/         # TypeScript interfaces
│   │   └── main.tsx          # Theme and app entry
│   └── package.json
│
└── docker/
    ├── server/
    │   ├── Dockerfile
    │   └── .dockerignore
    ├── client/
    │   ├── Dockerfile
    │   └── .dockerignore
    └── docker-compose.yml         # Full stack (Redis + Server + Client)
```

## Quick Start

### 1. Clone and Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment

Server uses `.env` file for configuration:

```bash
cd server
cp .env.example .env  # Create from template if available
```

### 3. Run Full Stack with Docker Compose

From the project root:

```bash
docker-compose -f docker/docker-compose.yml up
```

This will start:

- **Redis** on `localhost:6379`
- **Server** on `localhost:3001` (API)
- **Client** on `localhost:3000` (UI)

Visit `http://localhost:3000` in your browser.

## Running with Docker Compose

### Full Stack (Recommended for Development)

```bash
# From project root
docker-compose -f docker/docker-compose.yml up

# With rebuild
docker-compose -f docker/docker-compose.yml up --build

# In background
docker-compose -f docker/docker-compose.yml up -d --wait

# View logs
docker-compose -f docker/docker-compose.yml logs -f

# Stop
docker-compose -f docker/docker-compose.yml down
```

**Endpoints:**

- Client: http://localhost:3000
- Server API: http://localhost:3001/api
- Server Health: http://localhost:3001/api/health
- Redis: localhost:6379

### Redis Only (For Testing)

```bash
# Start only Redis service
docker-compose -f docker/docker-compose.yml up redis

# In background
docker-compose -f docker/docker-compose.yml up -d redis

# Stop
docker-compose -f docker/docker-compose.yml down
```

This is useful for running server/client tests independently while Redis is already running.

## Running Services Separately

#### Start Redis (Docker only)

#### Start Server

```bash
cd server

# Install dependencies (if not done)
npm install

# Create .env file with Redis configuration
echo "REDIS_HOST=localhost" > .env
echo "REDIS_PORT=6379" >> .env

# Development mode (with hot reload)
npm run start:dev

# Or production mode
npm run start

# Server runs on http://localhost:3001
```

#### Start Client

```bash
cd client

# Install dependencies (if not done)
npm install

# Development mode with Vite
VITE_API_URL=http://localhost:3001 npm run dev

# Client runs on http://localhost:3000
```

**Environment Variables for Client:**

- `VITE_API_URL` - Server API base URL (default: `http://localhost:3001`)

## Testing

### Run Server Tests

```bash
docker-compose -f docker/docker-compose.yml up redis

cd server

# Install dependencies
npm install

# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Client Development and Testing

```bash
cd client

# Install dependencies
npm install

# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Architecture

### Backend (NestJS)

**Key Features:**

- RESTful API with health checks
- Redis Stream integration for message queuing
- Server-Sent Events (SSE) for real-time updates
- TypeScript for type safety
- Modular architecture

**Endpoints:**

- `POST /api/ping` - Send a PING message
- `GET /api/ping/pong` - Subscribe to PONG messages (SSE)
- `GET /api/health` - Health check

**Modules:**

- `health` - Service health status
- `ping` - PING/PONG message handling
- `redis` - Redis connection and stream processing

### Frontend (React + Vite)

**Key Features:**

- Material-UI component library
- Dark theme with semantic colors
- Real-time SSE subscription for PONG messages
- Custom hooks for business logic
- TypeScript for type safety
- Responsive design

**Components:**

- `HomePage` - Main application interface
- `Header` - Application title and branding
- `ConnectionStatus` - Real-time connection indicator
- `MessageInput` - Form to send PING messages
- `MessageHistory` - Display PING/PONG messages
- `ErrorAlert` - Error notifications
- `Footer` - Additional information

### Message Flow

1. **Client sends PING:**
   - User clicks "Send" button
   - React sends POST request to `/api/ping`
   - Server receives message and writes to Redis stream

2. **Server processes message:**
   - Redis stream listener detects new message
   - Message is transformed to PONG
   - PONG is broadcast via SSE

3. **Client receives PONG:**
   - Client's SSE subscription receives PONG
   - React state updates with new message
   - UI displays PONG with timestamp

### Data Models

**Message (Client/Server):**

```typescript
interface Message {
  id: string;
  message: string;
  type: 'PING' | 'PONG';
  timestamp: Date;
}
```

**RedisStream:**

- Stream name: Configurable via env
- Messages: JSON-encoded message objects
- Automatic cleanup after processing

## Docker Images

### Server Dockerfile

3-stage build:

1. **development** - Install dependencies
2. **build** - Build application (optimized node_modules)
3. **production** - Run with only dist files

Base: `node:22-slim`
Target port: `3001`

### Client Dockerfile

3-stage build:

1. **development** - Install dependencies with Vite
2. **build** - Build React app
3. **production** - Serve with `serve` package

Base: `node:22-slim`
Target port: `3000`

## Environment Variables

### Server

Create `server/.env`:

```
# Redis Configuration
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_STREAM_NAME=messages
REDIS_CONSUMER_GROUP=emcp-service

# Server Configuration
NODE_ENV=development
PORT=3001
```

### Client

Environment variables are injected at build time via Vite:

```
VITE_API_URL=http://localhost:3001
```

## Development Workflow

### Using Docker Compose

```bash
# Start all services
docker-compose -f docker/docker-compose.yml up

# View logs for specific service
docker-compose -f docker/docker-compose.yml logs -f client
docker-compose -f docker/docker-compose.yml logs -f api

# Rebuild images
docker-compose -f docker/docker-compose.yml up --build

# Stop all services
docker-compose -f docker/docker-compose.yml down

# Stop and remove volumes
docker-compose -f docker/docker-compose.yml down -v
```

### Local Development with Node.js

```bash
# Terminal 1: Redis
docker run -d --name redis -p 6379:6379 redis:alpine

# Terminal 2: Server
cd server
npm run start:dev

# Terminal 3: Client
cd client
npm run dev
```

## Troubleshooting

### Client won't start in Docker: "EACCES: permission denied"

**Cause:** Volume mount permissions issue with Vite

**Solution:**

```bash
# Rebuild without cache
docker-compose -f docker/docker-compose.yml up --build --no-cache

# Or remove volumes and rebuild
docker-compose -f docker/docker-compose.yml down -v
docker-compose -f docker/docker-compose.yml up --build
```

### Can't connect to Redis

**Check:**

1. Redis container is running: `docker ps | grep redis`
2. Host/port matches environment variables
3. Firewall not blocking port 6379

### Server health check failing

**Check:**

1. Server is running: `curl http://localhost:3001/api/health`
2. Check logs: `docker-compose logs api`
3. Ensure Redis is accessible to server

### Client can't reach API

**Check:**

1. `VITE_API_URL` environment variable is set correctly
2. API server is running and accessible
3. No CORS issues (check browser console)
4. Ensure both services are on the same Docker network

## Performance Tips

- Use Docker volumes for node_modules to avoid reinstalling
- Set `NODE_ENV=production` for optimized builds
- Use health checks to prevent cascading failures
- Enable caching in Dockerfile layers

## Security Considerations

- All containers run as non-root user (UID 1000)
- Node.js slim images reduce attack surface
- Environment variables for sensitive config (not hardcoded)
- Health checks prevent traffic to failed containers

## Contributing

1. Create a feature branch
2. Make changes with clear commit messages
3. Test locally and with Docker
4. Push and create a pull request

## Support

For issues or questions:

- Email: itzhak@enclaive.io
- Check existing documentation and logs first
- Include relevant error messages and Docker output

## License

Part of Enclaive development home test
