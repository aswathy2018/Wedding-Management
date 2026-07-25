import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const reviewService = {
  create: async (data) => (await API.post(ENDPOINTS.REVIEWS.BASE, data)).data,
  getAll: async () => (await API.get(ENDPOINTS.REVIEWS.BASE)).data,
};
