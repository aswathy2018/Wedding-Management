import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const galleryService = {
  getAll: async () => (await API.get(ENDPOINTS.GALLERY.BASE)).data,
  create: async (data) => (await API.post(ENDPOINTS.GALLERY.BASE, data)).data,
};
