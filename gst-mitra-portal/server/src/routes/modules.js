import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Router } from 'express';
import multer from 'multer';
import { notifyModulePublished } from '../services/mailer.js';
import { requireAuth, requireRole } from '../utils/authentication.js';
import { moduleSchema, validate } from '../utils/validators.js';

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '..', '..', 'uploads');

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^\w.-]/g, '-');
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 250 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['application/pdf', 'video/mp4', 'video/webm', 'image/png', 'image/jpeg'];
    cb(null, allowed.includes(file.mimetype));
  }
});

router.get('/', async (req, res, next) => {
  try {
    const modules = await req.app.locals.db.listModules({
      language: req.query.language,
      includeDrafts: req.query.includeDrafts === 'true'
    });
    return res.json({ modules });
  } catch (error) {
    return next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const module = await req.app.locals.db.getModuleById(req.params.id);

    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }

    return res.json({ module });
  } catch (error) {
    return next(error);
  }
});

router.post(
  '/',
  requireAuth,
  requireRole('ADMIN', 'INSTRUCTOR'),
  upload.fields([
    { name: 'resource', maxCount: 1 },
    { name: 'video', maxCount: 1 },
    { name: 'preview', maxCount: 1 }
  ]),
  validate(moduleSchema),
  async (req, res, next) => {
    try {
      const files = req.files || {};
      const preview = files.preview?.[0];
      const module = await req.app.locals.db.createModule({
        ...req.body,
        previewImageUrl: req.body.previewImageUrl || (preview ? `/uploads/${preview.filename}` : null)
      });

      if (module.isPublished) {
        const users = await req.app.locals.db.listUsers();
        await notifyModulePublished(module, users);
      }

      return res.status(201).json({ module });
    } catch (error) {
      return next(error);
    }
  }
);

export default router;
