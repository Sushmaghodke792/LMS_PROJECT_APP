import * as faqService from './faq.service.js';

export const listFaq = async (req, res) => {
  try {
    const faq = await faqService.getAllFaq();
    res.json(faq);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch FAQ', details: err.message });
  }
};
