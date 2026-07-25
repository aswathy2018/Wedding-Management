import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const packageService = {
  getAll: async () => (await API.get(ENDPOINTS.PACKAGES.BASE)).data,
  create: async (data) => (await API.post(ENDPOINTS.PACKAGES.BASE, data)).data,
};
