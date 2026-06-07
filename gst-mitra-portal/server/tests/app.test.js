import request from 'supertest';
import app from '../src/app.js';

describe('GST Mitra API', () => {
  test('reports health', async () => {
    const response = await request(app).get('/health').expect(200);

    expect(response.body.status).toBe('ok');
    expect(response.body.service).toBe('gst-mitra-portal');
  });

  test('serves localized FAQs', async () => {
    const response = await request(app).get('/api/faq?locale=hi').expect(200);

    expect(response.body.locale).toBe('hi');
    expect(response.body.faqs.length).toBeGreaterThan(0);
    expect(response.body.title).toContain('प्रश्न');
  });

  test('registers and authenticates a learner', async () => {
    const email = `learner-${Date.now()}@example.com`;
    const registerResponse = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Asha Rawat',
        email,
        password: 'StrongPass123',
        preferredLanguage: 'hi'
      })
      .expect(201);

    expect(registerResponse.body.token).toBeTruthy();
    expect(registerResponse.body.user.passwordHash).toBeUndefined();

    const meResponse = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${registerResponse.body.token}`)
      .expect(200);

    expect(meResponse.body.user.email).toBe(email);
  });

  test('lists published modules with lessons and quizzes', async () => {
    const response = await request(app).get('/api/modules').expect(200);

    expect(response.body.modules.length).toBeGreaterThan(0);
    expect(response.body.modules[0]).toHaveProperty('lessons');
    expect(response.body.modules[0]).toHaveProperty('quizzes');
  });

  test('answers GST support chat in selected language', async () => {
    const response = await request(app)
      .post('/api/chat')
      .send({ message: 'How do I register for GST?', language: 'en' })
      .expect(200);

    expect(response.body.reply).toMatch(/registration|GST/i);
    expect(response.body.suggestedActions.length).toBeGreaterThan(0);
  });
});
