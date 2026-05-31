import api from './api';

export const submitContact = async (payload) => {
  const response = await api.post('/contact', payload);
  return response.data;
};

export const fetchContacts = async () => {
  const response = await api.get('/contact');
  return response.data;
};

export const fetchContactById = async (id) => {
  const response = await api.get(`/contact/${id}`);
  return response.data;
};

export const updateContact = async (id, payload) => {
  const response = await api.put(`/contact/${id}`, payload);
  return response.data;
};

export const deleteContact = async (id) => {
  const response = await api.delete(`/contact/${id}`);
  return response.data;
};
