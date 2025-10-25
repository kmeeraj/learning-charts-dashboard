# Learning Charts Dashboard

A full-stack data visualization application built with React (TypeScript) frontend and FastAPI (Python) backend for interactive charting and mathematical function visualization.

## 🚀 Quick Start

### Prerequisites
- **Python 3.11+** with pip
- **Node.js 20+** with npm
- **Git** for cloning the repository

### One-Command Setup & Run
```bash
# Clone the repository
git clone <repository-url>
cd learning

# Install backend dependencies and start server
cd backend && pip install -r requirements.txt && python main.py &

# Install frontend dependencies and start development server
cd ../frontend && npm install && npm start
```

**Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

## 📁 Project Structure

```
learning/
├── frontend/                 # React TypeScript frontend
│   ├── src/
│   │   ├── App.tsx          # Main application component
│   │   ├── App.css          # Application styles
│   │   └── index.tsx        # Application entry point
│   ├── package.json         # Frontend dependencies
│   └── tsconfig.json        # TypeScript configuration
├── backend/                  # FastAPI Python backend
│   ├── main.py              # FastAPI application
│   └── requirements.txt     # Python dependencies
└── README.md               # This file
```

## 🎯 Features

### Data Visualization
- **Line Charts**: Trigonometric functions, mathematical functions
- **Bar Charts**: Subject scores, statistical distributions
- **Pie Charts**: Study hours distribution
- **Scatter Plots**: Correlation analysis
- **Time Series**: Trend and seasonal analysis

### Mathematical Functions
- Quadratic, cubic, exponential, logarithmic functions
- Sine and cosine wave visualizations
- Interactive function plotting

### Statistical Analysis
- Normal distribution histograms
- Exponential distribution analysis
- Uniform distribution visualization
- Statistical summaries and insights

## 🛠️ Development Setup

### Backend Development

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment (recommended):**
   ```bash
   # Using venv
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   
   # Or using pyenv (if installed)
   pyenv activate learning-backend
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the development server:**
   ```bash
   python main.py
   ```

   The FastAPI server will start on `http://localhost:8000`

### Frontend Development

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The React app will start on `http://localhost:3000` and automatically open in your browser.

## 🏗️ Build Instructions

### Backend Build
The backend doesn't require a build step as it's a Python application. For production deployment:

```bash
cd backend
pip install -r requirements.txt
# The application is ready to run with: python main.py
```

### Frontend Build

1. **Build for production:**
   ```bash
   cd frontend
   npm run build
   ```

2. **The build artifacts will be stored in the `build/` directory**

3. **Test the production build locally:**
   ```bash
   npm install -g serve
   serve -s build
   ```

## 🚀 Deployment

### Backend Deployment (FastAPI)

#### Option 1: Using Uvicorn (Recommended)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

#### Option 2: Using Gunicorn (Production)
```bash
cd backend
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

#### Option 3: Docker Deployment
```dockerfile
# Dockerfile for backend
FROM python:3.11-slim

WORKDIR /app
COPY backend/requirements.txt .
RUN pip install -r requirements.txt

COPY backend/ .
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```bash
# Build and run Docker container
docker build -t learning-backend .
docker run -p 8000:8000 learning-backend
```

### Frontend Deployment

#### Option 1: Static Hosting (Netlify, Vercel, GitHub Pages)
```bash
cd frontend
npm run build
# Deploy the 'build' folder to your hosting service
```

#### Option 2: Nginx Deployment
```nginx
# nginx.conf
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        root /path/to/frontend/build;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
    
    location /api/ {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### Option 3: Docker Deployment
```dockerfile
# Dockerfile for frontend
FROM node:20-alpine as build

WORKDIR /app
COPY frontend/package*.json ./
RUN npm ci --only=production

COPY frontend/ .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Full Stack Deployment

#### Docker Compose
```yaml
# docker-compose.yml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - PYTHONPATH=/app

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
```

```bash
# Deploy with Docker Compose
docker-compose up -d
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```bash
# Optional: Add to backend/.env
CORS_ORIGINS=http://localhost:3000,https://yourdomain.com
DEBUG=True
```

#### Frontend (.env)
```bash
# Add to frontend/.env
REACT_APP_API_URL=http://localhost:8000
REACT_APP_ENVIRONMENT=development
```

### Production Configuration

Update the API base URL in `frontend/src/App.tsx`:
```typescript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
```

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | API health check |
| `GET` | `/api/charts/sample-data` | Sample chart data (line, bar, pie, scatter) |
| `GET` | `/api/charts/math-functions` | Mathematical function data |
| `GET` | `/api/charts/statistics` | Statistical distribution data |
| `GET` | `/api/charts/time-series` | Time series data |
| `POST` | `/api/charts/custom` | Create custom chart data |

## 🛠️ Technologies Used

### Backend Stack
- **FastAPI 0.104.1** - Modern Python web framework
- **Python 3.11+** - Programming language
- **NumPy 1.24.3** - Numerical computing
- **Pandas 2.0.3** - Data manipulation
- **Matplotlib 3.7.2** - Plotting library
- **Plotly 5.17.0** - Interactive plotting
- **Uvicorn** - ASGI server

### Frontend Stack
- **React 19.2.0** - UI library
- **TypeScript 4.9.5** - Type-safe JavaScript
- **Material-UI 7.3.4** - Component library
- **Recharts 3.3.0** - Chart library
- **Axios 1.12.2** - HTTP client

## 🧪 Testing

### Backend Testing
```bash
cd backend
pip install pytest pytest-asyncio httpx
pytest
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📝 Development Notes

- **CORS**: Backend is configured to allow requests from `http://localhost:3000`
- **Data Generation**: All chart data is generated using NumPy and Pandas for realistic datasets
- **Responsive Design**: Frontend uses Material-UI components with responsive flexbox layout
- **Interactive Charts**: Charts are rendered using Recharts for interactive visualizations
- **Type Safety**: Full TypeScript support for better development experience

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill process using port 8000
   lsof -ti:8000 | xargs kill -9
   
   # Kill process using port 3000
   lsof -ti:3000 | xargs kill -9
   ```

2. **Python Dependencies Issues**
   ```bash
   cd backend
   pip install --upgrade pip
   pip install -r requirements.txt --force-reinstall
   ```

3. **Node.js Dependencies Issues**
   ```bash
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **CORS Issues**
   - Ensure backend is running on port 8000
   - Check that CORS middleware is properly configured
   - Verify frontend is making requests to correct API URL

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
