const chatService = require('../services/chatService');

class ChatController {
  async getMessages(req, res, next) {
    try {
      const messages = await chatService.getMessages(req.params.conversationId);
      return res.status(200).json({ success: true, data: messages });
    } catch (error) { next(error); }
  }

  async sendMessage(req, res, next) {
    try {
      const message = await chatService.sendMessage({ sender: req.user.id, ...req.body });
      return res.status(201).json({ success: true, data: message });
    } catch (error) { next(error); }
  }
}

module.exports = new ChatController();
