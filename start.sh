#!/bin/bash
echo "Starting Quantum Chip Architect Backend..."
cd backend
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!

echo "Starting Quantum Chip Architect Frontend..."
cd ../frontend
npm install
npm run dev &
FRONTEND_PID=$!

echo "Both servers are running."
echo "Frontend: http://localhost:5173"
echo "Backend: http://localhost:8000"
echo "Press Ctrl+C to stop both servers."

trap "kill $BACKEND_PID $FRONTEND_PID" INT
wait
