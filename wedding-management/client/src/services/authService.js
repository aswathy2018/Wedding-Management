import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const authService = {
  login: async (credentials) => {
    const response = await API.post(ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data;
  },
  register: async (userData) => {
    const response = await API.post(ENDPOINTS.AUTH.REGISTER, userData);
    return response.data;
  },
  getMe: async () => {
    const response = await API.get(ENDPOINTS.AUTH.ME);
    return response.data;
  },
};
