import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const artistService = {
  getAll: async () => (await API.get(ENDPOINTS.ARTISTS.BASE)).data,
  getById: async (id) => (await API.get(`${ENDPOINTS.ARTISTS.BASE}/${id}`)).data,
};
