import React from 'react';
import Header from '../../../components/common/Header';
import ChatBox from '../../../components/chat/ChatBox';

const Messages = () => {
  return (
    <div>
      <Header title="Messages" subtitle="Real-time chat with vendors and event organizers." />
      <ChatBox messages={[{ sender: 'Vendor', text: 'Hi! Let us know your event date.' }]} onSendMessage={(text) => console.log(text)} />
    </div>
  );
};

export default Messages;
