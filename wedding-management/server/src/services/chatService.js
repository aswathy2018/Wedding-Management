const chatRepository = require('../repositories/chatRepository');

class ChatService {
  async getConversation(userId1, userId2) {
    return await chatRepository.findOrCreateConversation(userId1, userId2);
  }

  async getMessages(conversationId) {
    return await chatRepository.getMessages(conversationId);
  }

  async sendMessage(data) {
    return await chatRepository.createMessage(data);
  }
}

module.exports = new ChatService();
