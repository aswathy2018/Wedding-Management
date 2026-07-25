const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

class ChatRepository {
  async findOrCreateConversation(userId1, userId2) {
    let conv = await Conversation.findOne({
      participants: { $all: [userId1, userId2] },
    });
    if (!conv) {
      conv = await Conversation.create({ participants: [userId1, userId2] });
    }
    return conv;
  }

  async getMessages(conversationId) {
    return await Message.find({ conversation: conversationId }).populate('sender', 'name avatar');
  }

  async createMessage(data) {
    const msg = await Message.create(data);
    await Conversation.findByIdAndUpdate(data.conversation, { lastMessage: data.text });
    return msg;
  }
}

module.exports = new ChatRepository();
