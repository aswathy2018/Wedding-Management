import React, { useState } from 'react';

const ChatBox = ({ messages = [], onSendMessage }) => {
  const [text, setText] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text);
      setText('');
    }
  };

  return (
    <div style={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', padding: '1rem', height: '400px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ marginBottom: '0.5rem', padding: '0.5rem', backgroundColor: '#334155', borderRadius: '0.375rem' }}>
            <strong>{msg.sender}: </strong>{msg.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          style={{ flex: 1, padding: '0.5rem', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '0.25rem', color: '#fff' }}
        />
        <button type="submit" style={{ backgroundColor: '#e11d48', padding: '0.5rem 1rem', color: '#fff', borderRadius: '0.25rem' }}>Send</button>
      </form>
    </div>
  );
};

export default ChatBox;
