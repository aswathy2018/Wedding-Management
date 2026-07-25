import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const paymentService = {
  create: async (data) => (await API.post(ENDPOINTS.PAYMENTS.BASE, data)).data,
  getAll: async () => (await API.get(ENDPOINTS.PAYMENTS.BASE)).data,
};
