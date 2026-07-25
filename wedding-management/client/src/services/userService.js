import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const userService = {
  getProfile: async () => (await API.get(ENDPOINTS.USERS.PROFILE)).data,
  updateProfile: async (data) => (await API.put(ENDPOINTS.USERS.PROFILE, data)).data,
  getAll: async () => (await API.get(ENDPOINTS.USERS.ALL)).data,
};
