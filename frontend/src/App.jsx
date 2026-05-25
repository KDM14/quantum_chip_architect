import { useState } from 'react'
import './index.css'
import ChatPanel from './components/ChatPanel'
import ChipVisualizer from './components/ChipVisualizer'
import ArchitecturePanel from './components/ArchitecturePanel'

function App() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello. I am your Quantum Chip Architect Assistant. What kind of superconducting quantum processor are we designing today?' }
  ]);
  const [chipLayout, setChipLayout] = useState(null);
  const [architectureDetails, setArchitectureDetails] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async (text) => {
    const newMessages = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });
      
      const data = await response.json();
      
      setMessages((prev) => [...prev, { role: 'assistant', content: data.message }]);
      
      if (data.is_finalized && data.chip_layout) {
        setChipLayout(data.chip_layout);
        setArchitectureDetails(data.architecture_details);
      }
    } catch (error) {
      console.error('Error communicating with AI:', error);
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Connection to the AI engine failed. Please ensure the backend is running.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="app-container">
      <ChatPanel 
        messages={messages} 
        onSendMessage={handleSendMessage} 
        isTyping={isTyping} 
      />
      <ChipVisualizer layout={chipLayout} />
      <ArchitecturePanel details={architectureDetails} />
    </div>
  )
}

export default App
