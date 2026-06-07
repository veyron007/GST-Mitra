import { Router } from 'express';
import { notifyCourseCompleted } from '../services/mailer.js';
import { requireAuth } from '../utils/authentication.js';
import { completionSchema, progressSchema, validate } from '../utils/validators.js';

const router = Router();

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const progress = await req.app.locals.db.listProgressByUser(req.user.id);
    return res.json({ progress });
  } catch (error) {
    return next(error);
  }
});

router.put('/:lessonId', requireAuth, validate(progressSchema), async (req, res, next) => {
  try {
    const progress = await req.app.locals.db.updateProgress(req.user.id, {
      ...req.body,
      lessonId: req.params.lessonId || req.body.lessonId
    });

    return res.json({ progress });
  } catch (error) {
    return next(error);
  }
});

router.post('/course-complete', requireAuth, validate(completionSchema), async (req, res, next) => {
  try {
    const module = await req.app.locals.db.getModuleById(req.body.moduleId);

    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }

    const progress = await req.app.locals.db.updateProgress(req.user.id, {
      moduleId: module.id,
      lessonId: null,
      completed: true,
      scorePct: req.body.scorePct ?? null,
      lastPositionSec: 0
    });

    await notifyCourseCompleted(req.user, module);

    return res.json({ progress, message: 'Course completion recorded' });
  } catch (error) {
    return next(error);
  }
});

export default router;
