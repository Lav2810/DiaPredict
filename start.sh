#!/usr/bin/env bash
set -e

echo "============================================================"
echo "  DiaPredict: Diabetes Health & Risk Assessment Application"
echo "============================================================"
echo ""

# Determine script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"

# 1. Verify Python
if ! command -v python3 &> /dev/null; then
    echo "[ERROR] python3 could not be found. Please install Python 3.9+."
    exit 1
fi
echo "[OK] Python 3 is available."

# 2. Verify Node
if ! command -v npm &> /dev/null; then
    echo "[ERROR] npm could not be found. Please install Node.js 18+."
    exit 1
fi
echo "[OK] Node / npm is available."

# 3. Setup Backend
cd "$SCRIPT_DIR/backend"
if [ ! -d "venv" ]; then
    echo "[INFO] Creating Python virtual environment..."
    python3 -m venv venv
fi

source venv/bin/activate
echo "[INFO] Checking Python dependencies..."
pip install -r requirements.txt --trusted-host pypi.org --trusted-host files.pythonhosted.org --trusted-host pypi.python.org

echo "[INFO] Starting FastAPI Backend on http://127.0.0.1:8000 ..."
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload &
BACKEND_PID=$!

# 4. Setup Frontend
cd "$SCRIPT_DIR/frontend"
if [ ! -d "node_modules" ]; then
    echo "[INFO] Installing frontend dependencies..."
    npm config set strict-ssl false
    npm install --no-audit --no-fund
fi

echo "[INFO] Starting Vite Frontend on http://localhost:5173 ..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "============================================================"
echo "  DiaPredict Application Servers Launched Successfully!"
echo "============================================================"
echo "  Frontend Application: http://localhost:5173"
echo "  Backend API Server:   http://127.0.0.1:8000"
echo "  API Documentation:    http://127.0.0.1:8000/docs"
echo "============================================================"
echo "Press Ctrl+C to stop both servers."

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null" EXIT
wait
