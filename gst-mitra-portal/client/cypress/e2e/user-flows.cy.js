const modules = [
  {
    id: 'gst-basics',
    title: 'GST Basics for Small Businesses',
    description: 'Learn registration, invoices, return filing, and common compliance mistakes.',
    language: 'en',
    category: 'GST Fundamentals',
    level: 'beginner',
    previewImageUrl: '/images/gst-basics.png',
    estimatedMins: 38,
    lessons: [
      {
        id: 'lesson-gst-intro',
        title: 'What GST Means for Your Business',
        type: 'VIDEO',
        videoUrl: '/videos/placeholder.mp4',
        captionUrl: '/captions/gst-basics-en.vtt',
        order: 1
      }
    ],
    quizzes: [
      {
        id: 'quiz-gst-basics',
        title: 'GST Basics Check',
        passingPct: 70,
        questions: [
          {
            id: 'q1',
            prompt: 'Which identifier is required on a GST invoice?',
            explanation: 'GSTIN identifies the registered supplier or recipient.',
            answers: [
              { id: 'a1', text: 'GSTIN', isCorrect: true },
              { id: 'a2', text: 'Passport number', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            prompt: 'GST return filing can be ignored if sales are low.',
            explanation: 'Registered taxpayers must follow return obligations.',
            answers: [
              { id: 'a3', text: 'True', isCorrect: false },
              { id: 'a4', text: 'False', isCorrect: true }
            ]
          }
        ]
      }
    ]
  }
];

function stubApi() {
  cy.intercept('GET', '/api/modules*', { modules }).as('modules');
  cy.intercept('GET', '/api/modules/gst-basics', { module: modules[0] }).as('module');
  cy.intercept('GET', '/api/faq*', {
    locale: 'en',
    title: 'Frequently asked questions',
    faqs: [{ id: 'faq-registration', question: 'Who needs GST registration?', answer: 'Eligible businesses.' }]
  }).as('faq');
  cy.intercept('POST', '/api/auth/login', {
    token: 'test-token',
    user: {
      id: 'user-1',
      name: 'Asha Rawat',
      email: 'asha@example.com',
      preferredLanguage: 'en',
      role: 'LEARNER'
    }
  }).as('login');
  cy.intercept('GET', '/api/auth/me', {
    user: {
      id: 'user-1',
      name: 'Asha Rawat',
      email: 'asha@example.com',
      preferredLanguage: 'en',
      role: 'LEARNER'
    }
  }).as('me');
  cy.intercept('GET', '/api/progress/me', { progress: [] }).as('progress');
  cy.intercept('PUT', '/api/progress/*', {
    progress: {
      id: 'progress-1',
      userId: 'user-1',
      moduleId: 'gst-basics',
      lessonId: 'lesson-gst-intro',
      completed: true
    }
  }).as('saveProgress');
  cy.intercept('POST', '/api/progress/course-complete', {
    progress: {
      id: 'progress-2',
      userId: 'user-1',
      moduleId: 'gst-basics',
      lessonId: null,
      completed: true,
      scorePct: 100
    },
    message: 'Course completion recorded'
  }).as('courseComplete');
}

function signIn() {
  cy.visit('/login');
  cy.get('[data-cy="login-email"]').type('asha@example.com');
  cy.get('[data-cy="login-password"]').type('StrongPass123');
  cy.get('[data-cy="login-submit"]').click();
  cy.wait('@login');
}

function answerCurrentQuestion() {
  cy.get('[data-cy="quiz-player"]').then(($player) => {
    const text = $player.text();
    const answer = text.includes('identifier') ? 'GSTIN' : 'False';
    cy.wrap($player).find('[data-cy="quiz-options"]').contains(answer).click();
  });
}

describe('GST Mitra learner flows', () => {
  beforeEach(() => {
    localStorage.clear();
    stubApi();
  });

  it('lets a learner sign in and see modules', () => {
    signIn();
    cy.contains('Learning dashboard');
    cy.get('[data-cy="module-card"]').should('have.length', 1);
  });

  it('completes a module quiz and records progress', () => {
    signIn();
    cy.visit('/');
    cy.get('[data-cy="open-module"]').first().click();
    cy.get('[data-cy="lesson-view"]').should('exist');
    cy.get('[data-cy="complete-lesson"]').click();
    cy.wait('@saveProgress');

    answerCurrentQuestion();
    cy.contains('Next').click();
    answerCurrentQuestion();
    cy.get('[data-cy="finish-quiz"]').click();
    cy.wait('@courseComplete');
    cy.get('[data-cy="quiz-score"]').should('contain', '100%');
  });
});
