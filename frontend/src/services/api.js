import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const registerUser  = (data) => API.post('/auth/register', data);
export const loginUser     = (data) => API.post('/auth/login', data);
export const getProfile    = ()     => API.get('/auth/me');
export const updateProfile = (data) => API.put('/auth/me', data);

// Temples
export const getTemples  = (params) => API.get('/temples', { params });
export const getTemple   = (id)     => API.get(`/temples/${id}`);
export const createTemple = (data)  => API.post('/temples', data);
export const updateTemple = (id, data) => API.put(`/temples/${id}`, data);
export const deleteTemple = (id)    => API.delete(`/temples/${id}`);

// Slots
export const getSlots   = (params) => API.get('/slots', { params });
export const createSlot = (data)   => API.post('/slots', data);
export const updateSlot = (id, data) => API.put(`/slots/${id}`, data);
export const deleteSlot = (id)     => API.delete(`/slots/${id}`);

// Bookings
export const createBooking  = (data) => API.post('/bookings', data);
export const getMyBookings  = ()     => API.get('/bookings/my');
export const cancelBooking  = (id)   => API.put(`/bookings/${id}/cancel`);
export const getAllBookings  = ()     => API.get('/bookings');

// Donations
export const makeDonation      = (data) => API.post('/donations', data);
export const getMyDonations    = ()     => API.get('/donations/my');
export const getAllDonations    = ()     => API.get('/donations');
