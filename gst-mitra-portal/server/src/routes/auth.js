import { Router } from 'express';
import { hashPassword, publicUser, requireAuth, signToken, verifyPassword } from '../utils/authentication.js';
import { loginSchema, registerSchema, validate } from '../utils/validators.js';

const router = Router();

router.post('/register', validate(registerSchema), async (req, res, next) => {
  try {
    const existingUser = await req.app.locals.db.findUserByEmail(req.body.email);

    if (existingUser) {
      return res.status(409).json({ error: 'Email is already registered' });
    }

    const user = await req.app.locals.db.createUser({
      name: req.body.name,
      email: req.body.email.toLowerCase(),
      passwordHash: await hashPassword(req.body.password),
      phone: req.body.phone || null,
      preferredLanguage: req.body.preferredLanguage,
      role: 'LEARNER'
    });

    return res.status(201).json({
      user: publicUser(user),
      token: signToken(user)
    });
  } catch (error) {
    return next(error);
  }
});

router.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const user = await req.app.locals.db.findUserByEmail(req.body.email.toLowerCase());

    if (!user || !(await verifyPassword(req.body.password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    return res.json({
      user: publicUser(user),
      token: signToken(user)
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/me', requireAuth, (req, res) => {
  return res.json({ user: publicUser(req.user) });
});

export default router;
