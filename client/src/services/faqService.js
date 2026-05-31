import api from './api';

export const getFaq = async () => {
  const response = await api.get('/faq');
  return response.data;
};
