import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const chatService = {
  getMessages: async (conversationId) => (await API.get(`${ENDPOINTS.CHATS.BASE}/${conversationId}`)).data,
  sendMessage: async (data) => (await API.post(`${ENDPOINTS.CHATS.BASE}/send`, data)).data,
};
