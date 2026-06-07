import Joi from 'joi';

const supportedLanguages = ['en', 'hi', 'gar', 'kum'];

export const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(80).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(8).max(72).required(),
  phone: Joi.string().trim().pattern(/^[+0-9\s-]{8,20}$/).allow('', null),
  preferredLanguage: Joi.string().valid(...supportedLanguages).default('en')
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required()
});

export const moduleSchema = Joi.object({
  title: Joi.string().trim().min(4).max(160).required(),
  description: Joi.string().trim().min(12).max(1200).required(),
  language: Joi.string().valid(...supportedLanguages).default('en'),
  category: Joi.string().trim().max(80).required(),
  level: Joi.string().valid('beginner', 'intermediate', 'advanced').default('beginner'),
  estimatedMins: Joi.number().integer().min(1).max(600).default(30),
  isPublished: Joi.boolean().default(false),
  previewImageUrl: Joi.string().uri({ allowRelative: true }).allow('', null)
});

export const progressSchema = Joi.object({
  moduleId: Joi.string().required(),
  lessonId: Joi.string().allow(null, ''),
  completed: Joi.boolean().default(false),
  scorePct: Joi.number().integer().min(0).max(100).allow(null),
  lastPositionSec: Joi.number().integer().min(0).default(0)
});

export const completionSchema = Joi.object({
  moduleId: Joi.string().required(),
  scorePct: Joi.number().integer().min(0).max(100).allow(null)
});

export const chatSchema = Joi.object({
  message: Joi.string().trim().min(1).max(1000).required(),
  language: Joi.string().valid(...supportedLanguages).default('en')
});

export function validate(schema, property = 'body') {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      return res.status(400).json({
        error: 'Validation failed',
        details: error.details.map((detail) => detail.message)
      });
    }

    req[property] = value;
    return next();
  };
}
