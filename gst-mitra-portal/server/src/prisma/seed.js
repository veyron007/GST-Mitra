import { PrismaClient } from '@prisma/client';
import { sampleModules } from '../services/repository.js';

const prisma = new PrismaClient();

function mapQuestion(question, order) {
  return {
    id: question.id,
    prompt: question.prompt,
    type: question.type,
    explanation: question.explanation,
    order,
    answers: {
      create: question.answers.map((answer, answerIndex) => ({
        id: answer.id,
        text: answer.text,
        isCorrect: answer.isCorrect,
        order: answerIndex + 1
      }))
    }
  };
}

async function seedModule(module) {
  await prisma.module.upsert({
    where: { id: module.id },
    create: {
      id: module.id,
      title: module.title,
      description: module.description,
      language: module.language,
      category: module.category,
      level: module.level,
      previewImageUrl: module.previewImageUrl,
      officialReferences: module.officialReferences || [],
      estimatedMins: module.estimatedMins,
      isPublished: module.isPublished,
      publishedAt: module.isPublished ? new Date() : null
    },
    update: {
      title: module.title,
      description: module.description,
      language: module.language,
      category: module.category,
      level: module.level,
      previewImageUrl: module.previewImageUrl,
      officialReferences: module.officialReferences || [],
      estimatedMins: module.estimatedMins,
      isPublished: module.isPublished,
      publishedAt: module.isPublished ? new Date() : null
    }
  });

  await prisma.lesson.deleteMany({ where: { moduleId: module.id } });
  await prisma.quiz.deleteMany({ where: { moduleId: module.id } });

  await Promise.all(
    module.lessons.map((lesson) =>
      prisma.lesson.create({
        data: {
          id: lesson.id,
          moduleId: module.id,
          title: lesson.title,
          summary: lesson.summary,
          type: lesson.type,
          content: lesson.content,
          videoUrl: lesson.videoUrl,
          captionUrl: lesson.captionUrl,
          resourceUrl: lesson.resourceUrl,
          order: lesson.order,
          durationSec: lesson.durationSec || 0
        }
      })
    )
  );

  await Promise.all(
    module.quizzes.map((quiz) =>
      prisma.quiz.create({
        data: {
          id: quiz.id,
          moduleId: module.id,
          title: quiz.title,
          passingPct: quiz.passingPct,
          questions: {
            create: quiz.questions.map(mapQuestion)
          }
        }
      })
    )
  );
}

async function main() {
  for (const module of sampleModules) {
    await seedModule(module);
  }

  console.log(`Seeded ${sampleModules.length} GST Mitra modules.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
