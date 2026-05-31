import api from './api';

export const signIn = async (userId, password) => {
  const response = await api.post('/auth/login', { userId, password });
  return response.data;
};

export const registerUser = async (payload) => {
  const response = await api.post('/auth/register', payload);
  return response.data;
};
