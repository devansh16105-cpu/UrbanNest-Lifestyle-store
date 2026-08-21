import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Leaf } from 'lucide-react';
import { N8N_CHATBOT_WEBHOOK_URL } from '../constants';
import './ChatWidget.css';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to the UrbanNest Atelier. I am your personal lifestyle assistant. How may I guide you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => 'session-' + Math.random().toString(36).substring(2, 9));
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (textOverride = null) => {
    const textToSend = typeof textOverride === 'string' ? textOverride : input;
    if (!textToSend.trim()) return;
    
    if (textOverride && textOverride.preventDefault) {
      textOverride.preventDefault();
    }

    const userMsg = { id: Date.now(), text: textToSend, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    if (!N8N_CHATBOT_WEBHOOK_URL) {
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          id: Date.now() + 1, 
          text: "Dev Warning: Chatbot webhook URL is not configured. Please add it to constants.js", 
          sender: 'bot' 
        }]);
        setIsLoading(false);
      }, 1000);
      return;
    }

    try {
      const response = await fetch(N8N_CHATBOT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // n8n expects "chatInput" for the prompt by default
        body: JSON.stringify({ chatInput: userMsg.text, sessionId: sessionId })
      });

      if (!response.ok) {
        throw new Error('Failed to connect to AI');
      }

      // n8n AI webhook returns NDJSON (streaming JSON) or standard JSON
      const textData = await response.text();
      let botResponse = "";

      try {
        // Try parsing as standard JSON first
        const data = JSON.parse(textData);
        if (data.type === 'error') {
          botResponse = data.content || "An error occurred with the AI assistant.";
        } else {
          botResponse = data.output || data.response || data.message || data.content || "Thank you for reaching out to UrbanNest.";
        }
      } catch (e) {
        // If it's NDJSON, we split by newline and extract 'content' from each chunk
        const lines = textData.split('\n').filter(line => line.trim() !== '');
        let combinedContent = "";
        
        for (const line of lines) {
          try {
            const chunk = JSON.parse(line);
            if (chunk.type === 'item' || chunk.type === 'data') {
              if (chunk.content) {
                combinedContent += chunk.content;
              }
            } else if (chunk.type === 'error') {
              combinedContent += "\n[Error: " + chunk.content + "]";
            }
          } catch (err) {
            // ignore unparseable chunks
          }
        }
        
        botResponse = combinedContent.trim() || "Thank you for reaching out to UrbanNest.";
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now() + 1, text: "I'm currently unable to connect to our atelier network. Please try again later.", sender: 'bot' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQuestions = [
    "What products do you sell?",
    "What are your store timings?",
    "Do you provide delivery?"
  ];

  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-title">
              <Leaf size={18} color="var(--apricot)" />
              <div>
                <span>UrbanNest AI Concierge</span>
                <div className="chat-subtitle">Your personal lifestyle assistant</div>
              </div>
            </div>
            <button className="chat-close" onClick={() => setIsOpen(false)} aria-label="Close chat">
              <X size={20} />
            </button>
          </div>
          
          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`chat-message ${msg.sender}`}>
                <div className="message-content">{msg.text}</div>
              </div>
            ))}
            {isLoading && (
              <div className="chat-message bot">
                <div className="message-content typing">
                  <span>.</span><span>.</span><span>.</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-suggestions">
            {suggestedQuestions.map((q, idx) => (
              <button key={idx} className="suggestion-btn" onClick={() => handleSend(q)}>
                {q}
              </button>
            ))}
          </div>
          
          <form className="chat-input-area" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="chat-input"
            />
            <button type="submit" className="chat-send-btn" disabled={!input.trim() || isLoading}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
      
      {!isOpen && (
        <button className="chat-toggle-btn" onClick={() => setIsOpen(true)}>
          <span className="chat-pulse"></span>
          <Leaf size={20} className="chat-icon" />
          <span className="chat-toggle-text">Ask UrbanNest AI</span>
        </button>
      )}
    </div>
  );
};

export default ChatWidget;
