import { useState, useRef, useEffect } from 'react';

export default function ChatPanel({ messages, onSendMessage, isTyping }) {
  const [input, setInput] = useState('');
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isTyping) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="panel chat-panel">
      <div className="panel-header">
        <h2>AI Architect Chat</h2>
      </div>
      <div className="panel-content">
        <div className="chat-history">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-bubble ${msg.role}`}>
              {msg.content}
            </div>
          ))}
          {isTyping && (
            <div className="chat-bubble ai typing">
              <em>Analyzing constraints...</em>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>
      </div>
      <form className="chat-input-container" onSubmit={handleSubmit}>
        <input
          type="text"
          className="chat-input"
          placeholder="Describe your design..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isTyping}
        />
        <button type="submit" className="chat-submit" disabled={isTyping || !input.trim()}>
          SEND
        </button>
      </form>
    </div>
  );
}
