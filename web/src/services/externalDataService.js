import api from './api';

export const fetchExternalData = async () => {
  try {
    const response = await api.get('/external-data');
    return response.data.items;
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
