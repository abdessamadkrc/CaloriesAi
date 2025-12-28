# Food Calories Analysis System

## Architecture
```
┌──────────────┐
│   Angular    │
│   Frontend   │
└──────┬───────┘
       │
       ↓
┌──────────────────────────────────────────┐
│          API Gateway (8080)              │
│         (JWT Validation)                 │
└────┬────────────┬───────────┬────────────┘
     │            │           │
     ↓            ↓           ↓
┌─────────┐  ┌─────────┐  ┌─────────────────┐
│  Auth   │  │ Profile │  │ Food Analysis   │
│ Service │  │ Service │  │    Service      │
│ (8081)  │  │ (8082)  │  │    (8083)       │
└─────────┘  └─────────┘  └────┬────────────┘
                                │
                                ↓
                           ┌─────────┐
                           │  Kafka  │
                           └─────────┘
                                ↓
                          ┌─────────┐
                          │  MySQL  │
                          └─────────┘
```

## Tech Stack
- **Backend**: Spring Boot 3.x, MySQL, Kafka
- **Frontend**: Angular 17
- **AI Models**: LLaVA (image), LLaMA (text)
- **Security**: JWT

## 🚀 Quick Start (After Restart)

### Prerequisites
- **Docker Desktop** - Must be running before starting services
- **JDK 17+** - For backend services
- **Node.js 18+** - For frontend

---

## Step-by-Step Startup Guide

### Step 1: Start Docker Desktop
1. Open **Docker Desktop** application
2. Wait until Docker is fully running (green status icon)

### Step 2: Start Docker Containers (MySQL & Kafka)
Open PowerShell/Terminal in the project folder and run:
```powershell
cd c:\Users\Samad\Desktop\food
docker-compose up -d
```
This starts MySQL (port 3306) and Kafka (port 9092).

> **Note:** Your data is persisted, so users and food history will still be there!

### Step 3: Start Backend Services
Open **4 separate terminals** and run each service:

**Terminal 1 - Auth Service (port 8081):**
```powershell
cd c:\Users\Samad\Desktop\food\backend\auth-service
java -jar target\auth-service-1.0.0.jar
```

**Terminal 2 - Food Analysis Service (port 8083):**
```powershell
cd c:\Users\Samad\Desktop\food\backend\food-analysis-service
java -jar target\food-analysis-service-1.0.0.jar
```

**Terminal 3 - API Gateway (port 8080):**
```powershell
cd c:\Users\Samad\Desktop\food\backend\api-gateway
java -jar target\api-gateway-1.0.0.jar
```

### Step 4: Start Frontend
**Terminal 4 - Angular Frontend (port 4200):**
```powershell
cd c:\Users\Samad\Desktop\food\frontend
npm start
```

### Step 5: Access the App
Open your browser and go to: **http://localhost:4200**

---

## 🛑 How to Stop Everything

### Stop Frontend & Backend
Press `Ctrl+C` in each terminal window.

### Stop Docker Containers
```powershell
cd c:\Users\Samad\Desktop\food
docker-compose down
```

---

## 🔧 Rebuild Services (After Code Changes)
If you modify backend code, rebuild before running:
```powershell
cd c:\Users\Samad\Desktop\food\backend\auth-service
mvn clean package -DskipTests

cd c:\Users\Samad\Desktop\food\backend\food-analysis-service
mvn clean package -DskipTests

cd c:\Users\Samad\Desktop\food\backend\api-gateway
mvn clean package -DskipTests
```

---

## Access Points
- **Frontend**: http://localhost:4200
- **API Gateway**: http://localhost:8080

## API Endpoints

### Auth Service
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user

### Profile Service
- GET `/api/profile` - Get user profile
- PUT `/api/profile` - Update profile

### Food Analysis Service
- POST `/api/food/analyze` - Analyze food image
- GET `/api/food/history` - Get analysis history

## Database Schema
```sql
-- Users table
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100)
);

-- Profiles table
CREATE TABLE profiles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT UNIQUE,
    name VARCHAR(100),
    age INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Food analysis table
CREATE TABLE food_analysis (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    food_name VARCHAR(255),
    calories INT,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```
