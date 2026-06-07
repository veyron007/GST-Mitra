import { Router } from 'express';
import { getTranslations, locales } from '../services/i18n.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const locale = locales().includes(req.query.locale) ? req.query.locale : 'en';
    const faqs = await req.app.locals.db.listFaqs(locale);
    return res.json({
      locale,
      title: getTranslations(locale).faq.title,
      faqs
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/translations/:locale', (req, res) => {
  const locale = locales().includes(req.params.locale) ? req.params.locale : 'en';
  return res.json({ locale, messages: getTranslations(locale) });
});

export default router;
