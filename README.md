# AlgoCore — Interactive Programming Assessment System

AlgoCore is a full-stack interactive programming assessment system that combines real-time code execution, secure authentication, and online judge capabilities to create a modern technical interview preparation experience.

 AlgoCore enables users to solve algorithmic problems, execute code in multiple languages, and receive real-time execution feedback in a professional online judge environment.

---

# Features

## Real-Time Authentication System

Implemented a secure real-time authentication and authorization system using custom JWT-based authentication flow.

Features include:

- User signup and login
- JWT token generation and verification
- Protected routes
- Persistent authentication sessions
- Secure backend authorization middleware

---

## Interactive Online Judge

Integrated Judge0 API for secure real-time code execution.

Supports:

- Custom input execution
- Asynchronous polling
- Execution feedback
- Detailed result evaluation

---

## Multi-Language Support

Currently supported:

- C++
- Java
- JavaScript

---

## Real-Time Code Execution

Users can:

- Write code
- Execute programs instantly
- Test custom inputs
- Receive execution results in real time

---

## Robust Error Handling

Properly handles:

- Compilation Errors
- Runtime Errors
- Invalid Inputs
- Time Limit Exceeded
- UTF-8 Encoding Issues
- Empty Output Cases

---

## Secure Backend Architecture

Includes:

- JWT authentication
- Environment-based secret management
- Protected APIs
- Secure request handling

---

## Cloud Media Management

Integrated with Cloudinary for secure cloud-based media storage and asset management.

---

## AI Integration

Integrated with Google Gemini APIs for future AI-powered platform enhancements.

---

## Scalable System Design

Built using modular backend architecture for:

- Maintainability
- Scalability
- Future microservice migration

---

# Supported Languages

| Language | Support |
|----------|----------|
| C++ | ✅ |
| Java | ✅ |
| JavaScript | ✅ |

---

# Installation Guide

## 1. Clone Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

```bash
cd AlgoCore
```

---

# Backend Setup

## 2. Navigate to Backend

```bash
cd backend
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Configure Environment Variables

Create a `.env` file inside the backend directory.

Example:

```env
PORT=3000

DB_CONNECT_STRING=your_mongodb_connection_string

JWT_KEY=your_jwt_secret_key

REDIS_PASS=your_redis_password

JUDGE0_KEY=your_rapidapi_judge0_key

GEMINI_KEY=your_google_gemini_api_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name

CLOUDINARY_API_KEY=your_cloudinary_api_key

CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

---

# Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Backend server port |
| `DB_CONNECT_STRING` | MongoDB connection string |
| `JWT_KEY` | Secret key for JWT authentication |
| `REDIS_PASS` | Redis password |
| `JUDGE0_KEY` | Judge0 RapidAPI key |
| `GEMINI_KEY` | Google Gemini API key |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

---

# Getting Judge0 API Key

## Step 1

Create an account on RapidAPI.

## Step 2

Subscribe to Judge0 CE API.

## Step 3

Copy your API key.

## Step 4

Add the key to your `.env` file.

---

# Start Backend Server

```bash
npm start
```

or

```bash
node src/index.js
```

Expected output:

```bash
DB Connected
Server listening at port number: 3000
```

---

# Frontend Setup

## 5. Open New Terminal

```bash
cd frontend
```

---

## 6. Install Frontend Dependencies

```bash
npm install
```

---

## 7. Start Frontend

```bash
npm run dev
```

or

```bash
npm start
```

---

# How the Execution System Works

```text
User
  ↓
Frontend
  ↓
Backend API
  ↓
Judge0 Submission API
  ↓
Submission Token
  ↓
Polling Judge0 Result API
  ↓
Decode Output
  ↓
Return Final Result to Frontend
```

---

# Example Execution

## Example C++ Program

```cpp
#include <iostream>
using namespace std;

int main() {

    int n;
    cin >> n;

    cout << (n % 2 == 0 ? "Even" : "Odd");

    return 0;
}
```

Input:

```text
4
```

Output:

```text
Even
```

---

# Error Handling

AlgoCore properly handles:

- Compilation Errors
- Runtime Errors
- Invalid Inputs
- Time Limit Exceeded
- Empty Outputs
- Judge0 UTF-8 Encoding Errors

---

# UTF-8 Handling

Judge0 may sometimes return outputs that cannot be directly converted into UTF-8.

This issue is resolved by:

- Fetching execution results using Base64 encoding
- Decoding execution responses safely on the backend before sending them to the frontend

---

# Security Notes

## Important

Never expose:

- API keys
- Database credentials
- JWT secrets
- Environment variables

Always use `.env` files for secrets.

---

# Recommended `.gitignore`

```gitignore
node_modules
.env
dist
build
```

---

# Future Enhancements

Planned improvements include:

- Contest system
- Leaderboards
- Docker sandbox execution
- Plagiarism detection
- Advanced analytics

---


