import API from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';

export const bookingService = {
  create: async (data) => (await API.post(ENDPOINTS.BOOKINGS.BASE, data)).data,
  getMyBookings: async () => (await API.get(ENDPOINTS.BOOKINGS.MY_BOOKINGS)).data,
  getAll: async () => (await API.get(ENDPOINTS.BOOKINGS.BASE)).data,
};
