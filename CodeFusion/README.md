# CodeFusion

A modern and attractive Online Multi-Language Compiler Website.

## Features

- Complete **Offline Local Execution** architecture. Runs directly on your machine without any external APIs.
- Code execution for C, C++, Java, Python, JavaScript, Go, and Rust.
- Beautiful Neon Dark Mode UI using Framer Motion and glassmorphism.
- Monaco Editor integration with keyboard shortcuts (Ctrl+Enter to run).
- Save code locally using Local Storage.
- Export and Download code functionality.
- Custom std-input and complete terminal output UI.

## Local Setup

### 1. Requirements

Ensure you have Node.js installed. For executing different languages offline, you will need those exact compilers installed locally and added to your system PATH:

- **Python**: `python` or `python3`
- **Node.js**: `node`
- **C/C++**: `gcc` and `g++` (MinGW-w64 on Windows)
- **Java**: `java` (JDK 11+)
- **Go**: `go`
- **Rust**: `rustc`

### 2. Backend Setup

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd CodeFusion/backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend:
   ```bash
   node server.js
   ```

### 3. Frontend Setup

1. Open up another terminal and navigate to the frontend folder:
   ```bash
   cd CodeFusion/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) For custom backend URLs, create a `.env` file in the `frontend/` folder:
   ```
   VITE_API_URL=http://localhost:5000
   ```
4. Start the React app:
   ```bash
   npm run dev
   ```

## Remote Deployment

### Deploying the Backend

Since the backend now uses your server's underlying local system processes (using `child_process.spawn`), the deployment container **must** have all the necessary compilers (Python, GCC, Node, Java, Go, Rustc) installed beforehand!
Standard Web App deployments on Render or Heroku usually only provide the Node environment. For full multi-language support remotely, deploying via a customized `Dockerfile` on a VPS, Railway, or AWS is required.

### Deploying the Frontend (Vercel)

The frontend is already configured with `vercel.json` to handle client-side routing.

1. Go to Vercel and click "Add New Project".
2. Select your `CodeFusion` repository.
3. In the "Framework Preset" it should automatically detect "Vite".
4. Change the "Root Directory" to `frontend`.
5. Under Environment Variables, add: `VITE_API_URL` and set it to your deployed Backend URL.
6. Click Deploy.
