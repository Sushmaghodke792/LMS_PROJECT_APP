import * as externalDataService from './external-data.service.js';

export const listExternalData = async (req, res) => {
  try {
    const { userId, user } = req.query;
    const { items, usedFallback } = await externalDataService.fetchExternalUsers({
      userId,
      user,
    });

    res.json({
      source: usedFallback
        ? 'fallback'
        : process.env.EXTERNAL_API_URL || 'https://jsonplaceholder.typicode.com/users',
      count: items.length,
      filters: { userId: userId || null, user: user || null },
      items,
    });
  } catch (err) {
    console.error('[external-data] Controller error:', err.message);
    res.status(502).json({
      error: 'Unable to load external data feed',
      details: err.message,
    });
  }
};
