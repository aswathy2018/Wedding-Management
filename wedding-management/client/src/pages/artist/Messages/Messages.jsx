import React from 'react';
import Header from '../../../components/common/Header';
import ChatBox from '../../../components/chat/ChatBox';

const ArtistMessages = () => {
  return (
    <div>
      <Header title="Client Conversations" subtitle="Chat with couples and event organizers." />
      <ChatBox messages={[{ sender: 'Customer', text: 'Hello, are you available on Dec 12?' }]} onSendMessage={(text) => console.log(text)} />
    </div>
  );
};

export default ArtistMessages;
