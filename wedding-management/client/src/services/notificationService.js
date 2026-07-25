import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const notificationService = {
  getAll: async () => (await API.get(ENDPOINTS.NOTIFICATIONS.BASE)).data,
  markAsRead: async (id) => (await API.patch(`${ENDPOINTS.NOTIFICATIONS.BASE}/${id}/read`)).data,
};
