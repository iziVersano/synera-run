# Synera Run - Dashboard & Forecasting Analytics

A modern full-stack TypeScript application featuring real-time forecasting analytics and feedback management for engineering workflows. Built with NestJS backend, React frontend, and Docker deployment.

## 🚀 Features

### Backend (NestJS)
- **JWT Authentication**: Secure token-based authentication system
- **Modular Architecture**: Clean separation of auth, forecast, feedback, and campaigns modules
- **DTOs & Validation**: Comprehensive input validation using class-validator
- **RESTful API**: Well-structured endpoints with consistent error handling
- **TypeScript**: Full type safety throughout the application

### Frontend (React + TypeScript)
- **Authentication Flow**: Login/logout with JWT token management
- **Modern Stack**: React 18 + TypeScript + Vite for fast development
- **State Management**: Redux Toolkit for UI state, React Query for server state
- **Protected Routes**: Route-based authentication with automatic redirects
- **Real-time Updates**: Auto-refreshing charts and feedback lists
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Interactive Charts**: Recharts for beautiful data visualization
- **Sentiment Analysis**: Color-coded feedback with category filtering

### DevOps & Deployment
- **Docker**: Multi-stage builds for optimized production images
- **Docker Compose**: Full stack orchestration with proper networking
- **Development Setup**: Hot reload for both frontend and backend
- **Production Ready**: Nginx reverse proxy with health checks

## 📋 Prerequisites

- **Node.js** 20+ 
- **npm** 8+
- **Docker** 20+ (optional, for containerized deployment)
- **Docker Compose** 2+ (optional, for multi-service deployment)

## 🛠️ Quick Start

### Local Development

1. **Clone and Install Dependencies**
   ```bash
   git clone <repository-url>
   cd synera-run-dashboard
   npm install
   ```

2. **Environment Setup**
   ```bash
   # Backend environment
   cp backend/.env.example backend/.env.development
   # Edit backend/.env.development and set:
   # JWT_SECRET=your-secret-key
   # FEATURE_CAMPAIGNS=true
   # MOCK_CAMPAIGNS=true

   # Frontend environment
   cp frontend/.env.example frontend/.env.development
   # Edit frontend/.env.development and set:
   # VITE_API_URL=http://localhost:3001/api
   ```

3. **Start Development Servers**
   ```bash
   npm run dev
   ```

   This starts:
   - Backend API server on port 3001
   - Frontend development server on port 5000
   - Both servers with hot reload enabled

4. **Access the Application**
   - Dashboard: http://localhost:5000
   - API Documentation: http://localhost:3001/api

5. **Login Credentials**
   - Username: `admin`
   - Password: `password`

### Production Build

```bash
# Build both applications
npm run build

# Start production servers
npm start
```

### Docker Deployment

#### Development Environment
```bash
# Start development environment with hot reload
docker-compose -f docker-compose.dev.yml up --build
```

#### Production Environment
```bash
# Start production environment
docker-compose up --build

# Or run in background
docker-compose up -d --build
```

**Production URLs:**
- Frontend: http://localhost:8080
- Backend API: http://localhost:5000

## 📁 Project Structure

```
synera-run-dashboard/
├── backend/                    # NestJS API server
│   ├── src/
│   │   ├── forecast/          # Forecasting module
│   │   │   ├── forecast.controller.ts
│   │   │   ├── forecast.service.ts
│   │   │   └── forecast.module.ts
│   │   ├── feedback/          # Feedback module
│   │   │   ├── dto/
│   │   │   │   └── create-feedback.dto.ts
│   │   │   ├── feedback.controller.ts
│   │   │   ├── feedback.service.ts
│   │   │   └── feedback.module.ts
│   │   ├── app.module.ts      # Root module
│   │   └── main.ts           # Application entry point
│   ├── Dockerfile            # Production Docker image
│   ├── Dockerfile.dev        # Development Docker image
│   └── package.json
├── frontend/                   # React application
│   ├── src/
│   │   ├── components/        # Shared UI components
│   │   │   └── Dashboard.tsx  # Main dashboard layout
│   │   ├── features/          # Feature-specific components
│   │   │   ├── forecast/
│   │   │   │   └── ForecastChart.tsx
│   │   │   └── feedback/
│   │   │       ├── FeedbackList.tsx
│   │   │       └── FeedbackForm.tsx
│   │   ├── store/            # Redux store configuration
│   │   │   ├── store.ts
│   │   │   └── slices/
│   │   │       └── uiSlice.ts
│   │   ├── api/              # API client
│   │   │   └── client.ts
│   │   ├── types/            # TypeScript type definitions
│   │   │   └── index.ts
│   │   ├── App.tsx           # Root component
│   │   └── main.tsx          # Application entry point
│   ├── nginx.conf            # Production nginx configuration
│   ├── Dockerfile            # Production Docker image
│   ├── Dockerfile.dev        # Development Docker image
│   └── package.json
├── docker-compose.yml         # Production Docker Compose
├── docker-compose.dev.yml     # Development Docker Compose
└── package.json              # Root package.json for scripts
```

## 🔌 API Documentation

### Authentication

#### POST /api/auth/login
Login with username and password to receive JWT token.

**Request Body:**
```json
{
  "username": "admin",
  "password": "password"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password"}'
```

#### GET /api/auth/profile
Get current user profile (requires authentication).

**Headers:**
```
Authorization: Bearer <your-jwt-token>
```

### Forecast Endpoints

#### GET /api/forecast
Returns forecasting data for deployment success rates.

**Response:**
```typescript
{
  data: Array<{
    timestamp: string;
    value: number;        // Success rate percentage
    confidence: number;   // Confidence level (0-1)
    trend: 'up' | 'down' | 'stable';
  }>;
  metadata: {
    period: string;
    accuracy: number;
    lastUpdated: string;
  };
}
```

### Feedback Endpoints

#### GET /api/feedback/recent
Returns the 10 most recent feedback entries.

**Response:**
```typescript
Array<{
  id: string;
  message: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  author: string;
  timestamp: string;
  category: 'bug' | 'feature' | 'performance' | 'general';
}>
```

#### POST /api/feedback
Creates a new feedback entry.

**Request Body:**
```typescript
{
  message: string;        // Required, max 500 characters
  sentiment: 'positive' | 'negative' | 'neutral';
  author: string;         // Required, max 100 characters
  category: 'bug' | 'feature' | 'performance' | 'general';
}
```

**Response:** Created feedback object with generated ID and timestamp.

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```bash
# Backend Configuration
BACKEND_PORT=5000
NODE_ENV=production

# Frontend Configuration  
FRONTEND_PORT=8080

# API Configuration
API_BASE_URL=http://localhost:5000
```

### Port Configuration

**Development:**
- Backend: 3001
- Frontend: 5000

**Production (Docker):**
- Backend: 5000
- Frontend: 8080

## 🎨 UI/UX Features

### Dashboard Components
- **Real-time Forecasting Chart**: Interactive line chart with hover details
- **Sentiment-coded Feedback**: Color-coded feedback entries (green/red/gray)
- **Loading States**: Skeleton loading for all async operations
- **Error Handling**: Graceful error messages with retry capabilities
- **Form Validation**: Real-time validation with helpful error messages

### Interactive Elements
- **Hover Details**: Chart tooltips with detailed metrics
- **Auto-refresh**: Charts and lists update automatically
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Category Icons**: Visual indicators for feedback categories

## 🏗️ Architecture Decisions

### Backend Architecture
- **Modular Design**: Each feature (forecast, feedback) is a separate module
- **DTO Pattern**: Input validation using class-validator decorators
- **Service Layer**: Business logic separated from controllers
- **CORS Configuration**: Properly configured for frontend integration

### Frontend Architecture
- **Feature-based Structure**: Components organized by domain features
- **State Management Split**: Redux for UI state, React Query for server state
- **API Client**: Centralized HTTP client with error handling
- **Component Composition**: Reusable components with clear responsibilities

### DevOps Architecture
- **Multi-stage Builds**: Optimized Docker images for production
- **Health Checks**: Docker health checks for service monitoring
- **Reverse Proxy**: Nginx for static file serving and API proxying
- **Development Experience**: Hot reload and volume mounting for development

## 🚀 Future Improvements

### Short-term Enhancements
- [ ] Add user authentication and authorization
- [ ] Implement real-time WebSocket updates
- [ ] Add data export functionality (CSV, JSON)
- [ ] Enhanced filtering and search capabilities

### Long-term Roadmap
- [ ] PostgreSQL database integration
- [ ] Advanced analytics and machine learning
- [ ] Multi-tenant support
- [ ] Comprehensive test suite (Jest, Cypress)
- [ ] CI/CD pipeline with automated deployments
- [ ] Monitoring and observability (Prometheus, Grafana)

## 🛠️ Development Scripts

```bash
# Install all dependencies
npm install

# Development
npm run dev              # Start both backend and frontend
npm run dev:backend      # Start only backend
npm run dev:frontend     # Start only frontend

# Production
npm run build           # Build both applications
npm run build:backend   # Build only backend
npm run build:frontend  # Build only frontend
npm start              # Start production servers

# Docker Development
docker-compose -f docker-compose.dev.yml up --build

# Docker Production
docker-compose up --build
```

## 📝 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📞 Support

For questions or support, please open an issue in the repository or contact the development team.

---

**Built with ❤️ using modern TypeScript, React, and NestJS**