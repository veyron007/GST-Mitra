import { Router } from 'express';
import { askChatbot } from '../services/chatbot.js';
import { optionalAuth } from '../utils/authentication.js';
import { chatSchema, validate } from '../utils/validators.js';

const router = Router();

router.post('/', optionalAuth, validate(chatSchema), async (req, res, next) => {
  try {
    const response = await askChatbot(req.body);

    await req.app.locals.db.createChatLog({
      userId: req.user?.id || null,
      inputLanguage: req.body.language,
      userMessage: req.body.message,
      botResponse: response.reply,
      confidence: response.confidence
    });

    return res.json(response);
  } catch (error) {
    return next(error);
  }
});

export default router;
