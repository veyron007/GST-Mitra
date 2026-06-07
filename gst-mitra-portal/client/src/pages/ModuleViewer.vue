<script setup>
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import QuizPlayer from '../components/QuizPlayer.vue';
import VideoPlayer from '../components/VideoPlayer.vue';
import { api, useSessionStore } from '../store/index.js';

const route = useRoute();
const session = useSessionStore();
const { t } = useI18n();
const module = ref(null);
const activeLessonId = ref('');
const loading = ref(false);

const activeLesson = computed(() => module.value?.lessons?.find((lesson) => lesson.id === activeLessonId.value));
const quiz = computed(() => module.value?.quizzes?.[0]);
const moduleProgress = computed(() => session.progress.filter((entry) => entry.moduleId === module.value?.id));
const articleParagraphs = computed(() => {
  if (!activeLesson.value?.content) return [];
  return activeLesson.value.content.split(/\n{2,}/).filter(Boolean);
});

async function loadModule() {
  loading.value = true;
  try {
    const cached = session.modules.find((entry) => entry.id === route.params.id);
    if (cached?.lessons?.length || cached?.quizzes?.length) {
      module.value = cached;
    } else {
      const { data } = await api.get(`/api/modules/${route.params.id}`);
      module.value = data.module;
    }
    activeLessonId.value = module.value.lessons?.[0]?.id || '';
  } finally {
    loading.value = false;
  }
}

async function saveLessonProgress(completed = true, position = 0) {
  if (!module.value || !activeLesson.value) return;
  await session.updateProgress({
    moduleId: module.value.id,
    lessonId: activeLesson.value.id,
    completed,
    lastPositionSec: position
  });
}

async function handleQuizComplete(result) {
  await session.completeCourse(result.moduleId, result.scorePct);
}

onMounted(async () => {
  await session.fetchModules();
  await session.fetchProgress();
  await loadModule();
});
</script>

<template>
  <section>
    <el-skeleton v-if="loading || !module" :rows="8" animated />

    <template v-else>
      <header class="page-header">
        <div>
          <p class="eyebrow">{{ module.category }}</p>
          <h2 class="page-title">{{ module.title }}</h2>
          <p class="page-copy">{{ module.description }}</p>
        </div>
        <el-tag type="success">{{ module.level }}</el-tag>
      </header>

      <div class="viewer-layout">
        <section class="viewer-panel">
          <h2 class="section-title">{{ t('module.lessons') }}</h2>
          <el-tabs v-model="activeLessonId" class="lesson-tabs">
            <el-tab-pane
              v-for="lesson in module.lessons"
              :key="lesson.id"
              :label="lesson.title"
              :name="lesson.id"
            />
          </el-tabs>

          <article v-if="activeLesson" class="lesson-view" data-cy="lesson-view">
            <VideoPlayer
              v-if="activeLesson.type === 'VIDEO'"
              :src="activeLesson.videoUrl || '/videos/placeholder.mp4'"
              :captions="activeLesson.captionUrl"
              :title="activeLesson.title"
              @ended="saveLessonProgress(true, $event.position)"
            />
            <div v-else class="article-lesson">
              <h3>{{ activeLesson.title }}</h3>
              <template v-if="articleParagraphs.length">
                <p v-for="paragraph in articleParagraphs" :key="paragraph">{{ paragraph }}</p>
              </template>
              <p v-else>{{ activeLesson.summary }}</p>
            </div>

            <el-button type="primary" plain data-cy="complete-lesson" @click="saveLessonProgress(true)">
              <el-icon><CircleCheck /></el-icon>
              {{ t('module.markComplete') }}
            </el-button>
          </article>
        </section>

        <aside class="support-panel">
          <h2 class="section-title">{{ t('home.progress') }}</h2>
          <div class="lesson-progress-list">
            <div v-for="lesson in module.lessons" :key="lesson.id">
              <el-icon>
                <CircleCheckFilled
                  v-if="moduleProgress.some((entry) => entry.lessonId === lesson.id && entry.completed)"
                />
                <Clock v-else />
              </el-icon>
              <span>{{ lesson.title }}</span>
            </div>
          </div>

          <div v-if="module.officialReferences?.length" class="reference-list">
            <h3>{{ t('module.references') }}</h3>
            <a
              v-for="reference in module.officialReferences"
              :key="reference.url"
              :href="reference.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <el-icon><Link /></el-icon>
              {{ reference.label }}
            </a>
          </div>
        </aside>
      </div>

      <QuizPlayer
        v-if="quiz"
        class="module-quiz"
        :quiz="quiz"
        :module-id="module.id"
        @complete="handleQuizComplete"
      />
    </template>
  </section>
</template>

<style scoped>
.lesson-tabs {
  margin-top: 16px;
}

.lesson-view {
  display: grid;
  gap: 16px;
}

.article-lesson {
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface-soft);
  padding: 18px;
  line-height: 1.7;
}

.article-lesson h3 {
  margin-top: 0;
}

.article-lesson p {
  margin: 0 0 12px;
}

.article-lesson p:last-child {
  margin-bottom: 0;
}

.lesson-progress-list {
  display: grid;
  gap: 12px;
  margin-top: 16px;
}

.lesson-progress-list > div {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 10px;
}

.lesson-progress-list .el-icon {
  color: var(--brand-green);
}

.reference-list {
  display: grid;
  gap: 10px;
  margin-top: 22px;
  border-top: 1px solid var(--line);
  padding-top: 18px;
}

.reference-list h3 {
  margin: 0;
  color: var(--ink);
  font-size: 1rem;
}

.reference-list a {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  color: var(--brand-blue);
  font-weight: 700;
  text-decoration: none;
}

.reference-list a:hover {
  text-decoration: underline;
}

.module-quiz {
  margin-top: 22px;
}
</style>
