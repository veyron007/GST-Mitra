<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps({
  quiz: {
    type: Object,
    required: true
  },
  moduleId: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['complete']);
const { t } = useI18n();
const questions = ref([]);
const currentIndex = ref(0);
const selectedAnswerId = ref('');
const answers = ref({});
const complete = ref(false);

const storageKey = computed(() => `gst-mitra-quiz-${props.quiz.id}`);
const currentQuestion = computed(() => questions.value[currentIndex.value]);
const currentAnswer = computed(() => {
  if (!currentQuestion.value) return null;
  return currentQuestion.value.answers.find((answer) => answer.id === selectedAnswerId.value);
});
const answered = computed(() => Boolean(selectedAnswerId.value));
const score = computed(() => {
  const total = questions.value.length || 1;
  const correct = questions.value.filter((question) => answers.value[question.id]?.isCorrect).length;
  return Math.round((correct / total) * 100);
});
const passed = computed(() => score.value >= (props.quiz.passingPct || 70));

function shuffle(list) {
  return [...list]
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

function resetQuiz() {
  questions.value = shuffle(props.quiz.questions || []).map((question) => ({
    ...question,
    answers: shuffle(question.answers || [])
  }));
  currentIndex.value = 0;
  selectedAnswerId.value = '';
  answers.value = {};
  complete.value = false;
  localStorage.removeItem(storageKey.value);
}

function persist() {
  localStorage.setItem(
    storageKey.value,
    JSON.stringify({
      currentIndex: currentIndex.value,
      answers: answers.value,
      complete: complete.value
    })
  );
}

function restore() {
  const saved = localStorage.getItem(storageKey.value);
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    currentIndex.value = parsed.currentIndex || 0;
    answers.value = parsed.answers || {};
    complete.value = Boolean(parsed.complete);
    selectedAnswerId.value = answers.value[currentQuestion.value?.id]?.answerId || '';
  } catch {
    localStorage.removeItem(storageKey.value);
  }
}

function selectAnswer(answerId) {
  selectedAnswerId.value = answerId;
  const answer = currentQuestion.value.answers.find((entry) => entry.id === answerId);
  answers.value[currentQuestion.value.id] = {
    answerId,
    isCorrect: Boolean(answer?.isCorrect)
  };
  persist();
}

function move(delta) {
  const nextIndex = Math.min(Math.max(currentIndex.value + delta, 0), questions.value.length - 1);
  currentIndex.value = nextIndex;
  selectedAnswerId.value = answers.value[currentQuestion.value?.id]?.answerId || '';
  persist();
}

function finish() {
  complete.value = true;
  persist();
  emit('complete', {
    moduleId: props.moduleId,
    quizId: props.quiz.id,
    scorePct: score.value,
    passed: passed.value
  });
}

watch(
  () => props.quiz.id,
  () => {
    resetQuiz();
    restore();
  }
);

onMounted(() => {
  resetQuiz();
  restore();
});
</script>

<template>
  <section class="quiz-player" data-cy="quiz-player" :aria-label="quiz.title">
    <header class="quiz-player__header">
      <div>
        <p class="eyebrow">{{ t('module.quiz') }}</p>
        <h2>{{ quiz.title }}</h2>
      </div>
      <el-tag>{{ currentIndex + 1 }} / {{ questions.length }}</el-tag>
    </header>

    <div v-if="!complete && currentQuestion" class="quiz-player__question">
      <h3>{{ currentQuestion.prompt }}</h3>

      <el-radio-group
        :model-value="selectedAnswerId"
        class="quiz-player__answers"
        data-cy="quiz-options"
        @change="selectAnswer"
      >
        <el-radio
          v-for="answer in currentQuestion.answers"
          :key="answer.id"
          :value="answer.id"
          border
        >
          {{ answer.text }}
        </el-radio>
      </el-radio-group>

      <el-alert
        v-if="answered"
        :title="currentAnswer?.isCorrect ? t('module.passed') : t('module.feedback')"
        :type="currentAnswer?.isCorrect ? 'success' : 'warning'"
        :description="currentQuestion.explanation"
        show-icon
        :closable="false"
      />

      <footer class="quiz-player__actions">
        <el-button :disabled="currentIndex === 0" @click="move(-1)">
          <el-icon><ArrowLeft /></el-icon>
          {{ t('module.previous') }}
        </el-button>
        <el-button
          v-if="currentIndex < questions.length - 1"
          type="primary"
          :disabled="!answered"
          @click="move(1)"
        >
          {{ t('module.next') }}
          <el-icon><ArrowRight /></el-icon>
        </el-button>
        <el-button
          v-else
          type="success"
          :disabled="!answered"
          data-cy="finish-quiz"
          @click="finish"
        >
          <el-icon><CircleCheck /></el-icon>
          {{ t('module.complete') }}
        </el-button>
      </footer>
    </div>

    <div v-else class="quiz-player__summary" data-cy="quiz-score">
      <el-progress type="dashboard" :percentage="score" />
      <h3>{{ t('module.score') }}: {{ score }}%</h3>
      <el-tag :type="passed ? 'success' : 'danger'">
        {{ passed ? t('module.passed') : t('module.retry') }}
      </el-tag>
      <el-button type="primary" plain @click="resetQuiz">
        <el-icon><Refresh /></el-icon>
        {{ t('module.retry') }}
      </el-button>
    </div>
  </section>
</template>

<style scoped>
.quiz-player {
  display: grid;
  gap: 18px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  padding: 20px;
}

.quiz-player__header,
.quiz-player__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.quiz-player__header h2,
.quiz-player__question h3,
.quiz-player__summary h3 {
  margin: 0;
  color: var(--ink);
  letter-spacing: 0;
}

.quiz-player__question,
.quiz-player__summary,
.quiz-player__answers {
  display: grid;
  gap: 14px;
}

.quiz-player__answers :deep(.el-radio) {
  display: flex;
  align-items: center;
  min-height: 48px;
  margin: 0;
  white-space: normal;
}

.quiz-player__summary {
  justify-items: center;
  text-align: center;
}

@media (max-width: 640px) {
  .quiz-player__header,
  .quiz-player__actions {
    align-items: stretch;
    flex-direction: column;
  }
}
</style>
