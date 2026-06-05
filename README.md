# GitHub Gists API

A simple HTTP API to fetch a user's public Gists from GitHub.

## Prerequisites

- Node.js 20+
- Docker (optional, for containerization)

## Installation and Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

The server will run on http://localhost:8080

## API Endpoints

### 1. Health Check
Check if the server is running.

- **Endpoint**: `GET /health`
- **Example**:
  ```bash
  curl http://localhost:8080/health
  ```
- **Response (JSON)**:
  ```json
  {
    "status": "ok"
  }
  ```

### 2. Get User's Public Gists
Fetch a list of a user's public Gists from GitHub.

- **Endpoint**: `GET /:username`
- **Path Parameter**:
  - `username`: GitHub username of the user whose Gists you want to retrieve
- **Example**:
  ```bash
  curl http://localhost:8080/TrendyDialogGroup
  ```
- **Errors**:
  - 404: User not found
  - 500: Internal server error

## Running Tests

To run automated tests (using Jest and Supertest):
```bash
npm test
```

## Docker

### Build the Docker Image
```bash
docker build -t gist-api .
```

### Run the Docker Container
```bash
docker run -p 8080:8080 gist-api
```