import { useState, useRef, useEffect } from 'react';

const QUICK_MESSAGES = [
  'Good luck!',
  'Good game!',
  'Well played!',
  'Nice move!',
  'Thank you!',
  'Sorry!',
];

export default function ChatBox({ messages, onSend, disabled }) {
  const [input, setInput] = useState('');
  const [showQuick, setShowQuick] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || disabled) return;
    onSend(text);
    setInput('');
  };

  const handleQuickMessage = (msg) => {
    if (disabled) return;
    onSend(msg);
    setShowQuick(false);
  };

  return (
    <div className="chat-box card">
      <div className="chat-box-header">
        <h4 className="chat-box-title">Chat</h4>
        <button
          type="button"
          className="btn btn-ghost btn-xs"
          onClick={() => setShowQuick(!showQuick)}
        >
          Quick
        </button>
      </div>
      {showQuick && (
        <div className="chat-quick-messages">
          {QUICK_MESSAGES.map((msg) => (
            <button
              key={msg}
              type="button"
              className="chat-quick-btn"
              onClick={() => handleQuickMessage(msg)}
              disabled={disabled}
            >
              {msg}
            </button>
          ))}
        </div>
      )}
      <div ref={listRef} className="chat-box-messages">
        {messages.length === 0 && (
          <p className="chat-box-empty">No messages yet.</p>
        )}
        {messages.map((m) => (
          <div key={m._id || m.createdAt} className="chat-message">
            <strong className="chat-message-name">{m.userId?.name ?? 'User'}:</strong>{' '}
            <span className="chat-message-body">{m.body}</span>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="chat-box-form">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          disabled={disabled}
          className="chat-box-input"
        />
        <button type="submit" className="btn btn-primary" disabled={disabled || !input.trim()}>
          Send
        </button>
      </form>
      <style>{`
        .chat-box {
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 400px;
        }
        .chat-box-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-3);
        }
        .chat-box-title {
          margin: 0;
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
        }
        .btn-xs { padding: var(--space-1) var(--space-2); font-size: var(--text-xs); }
        .chat-quick-messages {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-bottom: var(--space-3);
          padding: var(--space-2);
          background: var(--color-bg-soft);
          border-radius: var(--radius);
        }
        .chat-quick-btn {
          padding: var(--space-1) var(--space-3);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          background: var(--color-bg-elevated);
          color: var(--color-text);
          font-size: var(--text-xs);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .chat-quick-btn:hover:not(:disabled) {
          background: var(--color-forest);
          color: var(--color-cream);
          border-color: var(--color-forest);
        }
        .chat-quick-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .chat-box-messages {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding: var(--space-4);
          margin-bottom: var(--space-3);
          background: var(--color-bg);
          border-radius: var(--radius);
        }

        .chat-box-messages::-webkit-scrollbar {
          width: 6px;
        }

        .chat-box-messages::-webkit-scrollbar-track {
          background: var(--color-bg-soft);
          border-radius: 3px;
        }

        .chat-box-messages::-webkit-scrollbar-thumb {
          background: var(--color-sage);
          border-radius: 3px;
        }

        .chat-box-messages::-webkit-scrollbar-thumb:hover {
          background: var(--color-forest);
        }
        .chat-box-empty {
          color: var(--color-text-muted);
          font-size: var(--text-sm);
          margin: 0;
        }
        .chat-message {
          margin-bottom: var(--space-3);
          padding: var(--space-3);
          background: var(--color-bg-elevated);
          border-radius: var(--radius);
          border-left: 3px solid var(--color-forest);
          font-size: var(--text-sm);
          line-height: 1.5;
          transition: all var(--transition-fast);
        }

        .chat-message:hover {
          box-shadow: var(--shadow-sm);
          transform: translateX(2px);
        }

        .chat-message-name { 
          color: var(--color-forest); 
          font-weight: var(--font-semibold);
          display: block;
          margin-bottom: var(--space-1);
        }
        
        .chat-message-body { 
          color: var(--color-text); 
          word-wrap: break-word;
        }
        .chat-box-form {
          display: flex;
          gap: var(--space-2);
        }
        .chat-box-input {
          flex: 1;
          padding: var(--space-3) var(--space-4);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          background: var(--color-bg-elevated);
          font-size: var(--text-sm);
        }
        .chat-box-input:focus {
          outline: none;
          border-color: var(--color-forest);
          box-shadow: 0 0 0 2px rgba(var(--color-forest-rgb), 0.2);
        }
      `}</style>
    </div>
  );
}
