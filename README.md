# Quantum Chip Architect Assistant

## Detailed Description

This project is an **AI-powered conversational platform for conceptual quantum chip design automation**. It allows quantum engineers and researchers to design superconducting quantum processor layouts using natural language. 

The application behaves like an AI Quantum Chip Architect Assistant, ensuring that design constraints—such as scalability, topology, and cross-talk—are thoroughly considered before any layout is generated.

### Core Architecture

The application is built using a modern, decoupled full-stack architecture:

1. **Frontend (React + Vite)**
   - **Styling**: Built entirely with Vanilla CSS. Features a futuristic, engineering-focused aesthetic including glassmorphism, glowing neon accents, and dark-mode themes.
   - **Chat Panel**: Simulates an intelligent dialogue, keeping a history of user constraints and AI clarification questions.
   - **Chip Visualizer**: A highly dynamic, custom SVG rendering engine. It calculates coordinates on the fly to render:
     - **Transmon Qubits**: Metallic cross-shaped pads representing the qubits.
     - **Resonator Buses**: Meandering blue lines connecting qubits for entanglement.
     - **Readout Lines**: Dotted purple lines connecting qubits to feedlines.
     - **Feedlines**: Thick core paths for microwave signal reading.
   - **Architecture Panel**: Displays the logical reasoning behind the design, recommended features (e.g., Purcell filters), and tradeoff analysis.

2. **Backend (Python FastAPI)**
   - **API Layer**: Exposes a `/chat` endpoint that receives the conversation history.
   - **AI Engine (`ai_engine.py`)**: 
     - Acts as a conversational state machine that asks 2 specific clarifying questions based on Qiskit Metal design principles before finalizing.
     - **Dynamic Layout Generator**: On the final turn, a text-parser extracts the requested **number of qubits** (e.g., "16 qubit") and the **topology** (e.g., "grid", "ring", "star", "line") from the chat history. 
     - **Geometry Algorithm**: Converts those logical constraints into exact mathematical X/Y coordinates for the frontend SVG canvas. It supports dynamic generation for an infinite number of qubits across the 4 supported topologies.

### Supported Topologies

- **Grid**: Best for scalable architectures and surface code error correction. Qubits are arranged in an optimal 2D array.
- **Ring**: Best for specific algorithms and periodic boundary condition simulations. Qubits are arranged in a perfect circle.
- **Star**: Features a central "hub" qubit connected to surrounding outer qubits. Best for fast multi-qubit entanglement.
- **Line**: A simple 1D array. Best for basic testing and calibration.

<img width="2798" height="1618" alt="Screenshot_2026-05-25_at_5 02 51_PM" src="https://github.com/user-attachments/assets/21318878-bc90-446e-b4a0-697236721120" />
### How to Run

1. Open your terminal and navigate to the project directory:
   ```bash
   cd ~/Desktop/quantum_chip_architect
   ```
2. Run the startup script to launch both the FastAPI backend and React frontend:
   ```bash
   ./start.sh
   ```
3. Open your browser and navigate to **http://localhost:5173**.
4. Start chatting! Describe the number of qubits and your preferred topology to see the magic happen.
# quantum_chip_architect
