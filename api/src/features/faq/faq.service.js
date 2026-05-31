import { query } from '../../config/db.js';
import { FALLBACK_FAQ } from '../../data/fallbackData.js';

export const getAllFaq = async () => {
  try {
    const result = await query(
      'SELECT id, question, answer FROM faq ORDER BY sort_order, id'
    );
    return result.rows;
  } catch (err) {
    console.warn('[faq] Database unavailable, using fallback data:', err.message);
    return FALLBACK_FAQ;
  }
};
