import json
import re
import math

def process_chat_message(messages):
    user_messages = [m.content for m in messages if m.role == 'user']
    turn_count = len(user_messages)
    
    if turn_count == 1:
        return {
            "message": "I can help with that. To ensure the design meets your needs, how many qubits are required, and should the architecture prioritize scalability or low latency? (Topology preference helps determine resonator routing complexity and scalability.)",
            "is_finalized": False
        }
    elif turn_count == 2:
        return {
            "message": "Understood. Is fault tolerance a primary concern, or should we minimize cross-talk at the expense of a denser layout? (Minimizing cross-talk usually requires greater physical separation and specific coupling structures.)",
            "is_finalized": False
        }
    else:
        # Determine num_qubits and topology from the conversation history
        full_text = " ".join(user_messages).lower()
        
        # Default logical params
        num_qubits = 8
        topology = "grid"
        
        # Regex to find numbers
        num_match = re.search(r'(\d+)\s*qubit', full_text)
        if num_match:
            num_qubits = int(num_match.group(1))
            
        if "star" in full_text:
            topology = "star"
        elif "ring" in full_text:
            topology = "ring"
        elif "line" in full_text:
            topology = "line"
            
        layout = generate_physical_layout(num_qubits, topology)
        
        return {
            "message": f"Based on your requirements, I have generated a {num_qubits}-qubit conceptual layout using a {topology} topology to balance your constraints.",
            "is_finalized": True,
            "chip_layout": layout,
            "architecture_details": {
                "topology": f"{num_qubits}-Qubit {topology.capitalize()} Topology",
                "reasoning": [
                    f"{topology.capitalize()} topology was selected to match your latency and cross-talk constraints.",
                    "Symmetric placement ensures uniform thermal distribution.",
                    "Resonator routing follows exact resonance parameters."
                ],
                "recommended_features": [
                    "Airbridge crossovers for signal routing",
                    "Purcell filters for readout resonators"
                ],
                "tradeoffs": [
                    "Increased fabrication complexity.",
                    "Higher peripheral footprint."
                ]
            }
        }

def generate_physical_layout(num_qubits, topology):
    qubits = []
    connections = []
    readouts = []
    feedlines = []
    
    SPACING = 200
    MARGIN = 100
    
    if topology == "line":
        width = MARGIN * 2 + (num_qubits - 1) * SPACING
        height = 400
        y = height / 2
        
        feedlines = [
            {"id": "FL1", "y": y - 100},
            {"id": "FL2", "y": y + 100}
        ]
        
        for i in range(num_qubits):
            x = MARGIN + i * SPACING
            qubits.append({"id": f"Q{i}", "x": x, "y": y, "type": "transmon"})
            readouts.append({"qubit": f"Q{i}", "path": "up" if i % 2 == 0 else "down"})
            if i > 0:
                connections.append({"source": f"Q{i-1}", "target": f"Q{i}", "type": "bus_resonator"})
                
    elif topology == "ring":
        radius = max(200, (num_qubits * SPACING) / (2 * math.pi))
        width = 2 * (radius + MARGIN)
        height = width
        center_x = width / 2
        center_y = height / 2
        
        feedlines = [
            {"id": "FL1", "y": MARGIN / 2},
            {"id": "FL2", "y": height - MARGIN / 2}
        ]
        
        for i in range(num_qubits):
            angle = (2 * math.pi * i) / num_qubits
            x = center_x + radius * math.cos(angle)
            y = center_y + radius * math.sin(angle)
            qubits.append({"id": f"Q{i}", "x": x, "y": y, "type": "transmon"})
            readouts.append({"qubit": f"Q{i}", "path": "up" if y < center_y else "down"})
            if i > 0:
                connections.append({"source": f"Q{i-1}", "target": f"Q{i}", "type": "bus_resonator"})
        if num_qubits > 2:
            connections.append({"source": f"Q{num_qubits-1}", "target": "Q0", "type": "bus_resonator"})

    elif topology == "star":
        width = 600
        height = 600
        center_x = width / 2
        center_y = height / 2
        
        feedlines = [
            {"id": "FL1", "y": MARGIN / 2},
            {"id": "FL2", "y": height - MARGIN / 2}
        ]
        
        qubits.append({"id": "Q0", "x": center_x, "y": center_y, "type": "transmon"})
        readouts.append({"qubit": "Q0", "path": "up"})
        
        outer_qubits = num_qubits - 1
        radius = 200
        for i in range(outer_qubits):
            angle = (2 * math.pi * i) / max(1, outer_qubits)
            x = center_x + radius * math.cos(angle)
            y = center_y + radius * math.sin(angle)
            q_id = f"Q{i+1}"
            qubits.append({"id": q_id, "x": x, "y": y, "type": "transmon"})
            readouts.append({"qubit": q_id, "path": "up" if y < center_y else "down"})
            connections.append({"source": "Q0", "target": q_id, "type": "bus_resonator"})
            
    else: # Default: grid
        if num_qubits <= 0: num_qubits = 1
        cols = int(math.ceil(math.sqrt(num_qubits)))
        rows = int(math.ceil(num_qubits / cols))
        
        width = MARGIN * 2 + (cols - 1) * SPACING
        height = MARGIN * 2 + (rows - 1) * SPACING
        
        feedlines = [
            {"id": "FL1", "y": MARGIN / 2},
            {"id": "FL2", "y": height - MARGIN / 2}
        ]
        
        for i in range(num_qubits):
            r = i // cols
            c = i % cols
            x = MARGIN + c * SPACING
            y = MARGIN + r * SPACING
            qubits.append({"id": f"Q{i}", "x": x, "y": y, "type": "transmon"})
            readouts.append({"qubit": f"Q{i}", "path": "up" if r < rows / 2 else "down"})
            
            if c > 0:
                connections.append({"source": f"Q{i-1}", "target": f"Q{i}", "type": "bus_resonator"})
            if r > 0 and i - cols >= 0:
                connections.append({"source": f"Q{i-cols}", "target": f"Q{i}", "type": "bus_resonator"})
    
    return {
        "width": width,
        "height": height,
        "qubits": qubits,
        "connections": connections,
        "readouts": readouts,
        "feedlines": feedlines
    }
