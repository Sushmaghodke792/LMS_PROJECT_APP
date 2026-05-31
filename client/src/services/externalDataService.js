import api from './api';

export const fetchExternalData = async (filters = {}) => {
  try {
    const response = await api.get('/external-data', { params: filters });
    return response.data;
  } catch (err) {
    const details = err.response?.data?.details;
    const message = err.response?.data?.error || 'Unable to load external data feed';
    const fullMessage = details ? `${message}: ${details}` : message;

    console.error('[external-data] Client fetch failed:', {
      status: err.response?.status,
      message: fullMessage,
    });

    throw new Error(fullMessage);
  }
};
