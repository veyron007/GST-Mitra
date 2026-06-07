<script setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps({
  module: {
    type: Object,
    required: true
  },
  progress: {
    type: Array,
    default: () => []
  }
});

const { t } = useI18n();
const imageFailed = ref(false);

const fallbackImages = {
  'gst-basics': '/images/gst-basics.png',
  'filing-returns': '/images/gst-returns.png',
  'rural-entrepreneurship': '/images/rural-gst.png',
  'registration-application': '/images/registration.png',
  'input-tax-credit': '/images/input-tax-credit.png',
  'gst-invoicing-einvoice': '/images/invoicing.png',
  'eway-bill-logistics': '/images/eway-bill.png',
  'composition-scheme': '/images/composition.png',
  'notices-and-compliance': '/images/compliance.png'
};

const previewSrc = computed(() => {
  if (imageFailed.value) return '/images/gst-basics.png';
  return props.module.previewImageUrl || fallbackImages[props.module.id] || '/images/gst-basics.png';
});

const percent = computed(() => {
  const moduleProgress = props.progress.filter((entry) => entry.moduleId === props.module.id);
  if (moduleProgress.some((entry) => entry.completed && !entry.lessonId)) return 100;
  const lessons = props.module.lessons?.length || 1;
  const completedLessons = moduleProgress.filter((entry) => entry.completed && entry.lessonId).length;
  return Math.min(100, Math.round((completedLessons / lessons) * 100));
});
</script>

<template>
  <article class="module-card" data-cy="module-card">
    <img
      class="module-card__image"
      :src="previewSrc"
      :alt="module.title"
      loading="lazy"
      @error="imageFailed = true"
    />

    <div class="module-card__body">
      <div class="module-card__meta">
        <el-tag type="success">{{ module.category }}</el-tag>
        <span>{{ t('home.minutes', { count: module.estimatedMins }) }}</span>
      </div>

      <h2>{{ module.title }}</h2>
      <p>{{ module.description }}</p>

      <div class="module-card__progress">
        <span>{{ t('home.progress') }}</span>
        <el-progress :percentage="percent" :stroke-width="10" />
      </div>

      <router-link :to="`/modules/${module.id}`" class="module-card__link" data-cy="open-module">
        <el-button type="primary">
          <el-icon><Reading /></el-icon>
          {{ t('module.start') }}
        </el-button>
      </router-link>
    </div>
  </article>
</template>

<style scoped>
.module-card {
  display: grid;
  min-height: 100%;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  box-shadow: 0 10px 24px rgba(12, 35, 66, 0.08);
}

.module-card__image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  background: #dce7f5;
}

.module-card__body {
  display: grid;
  gap: 12px;
  padding: 18px;
}

.module-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--muted);
  font-size: 0.9rem;
}

.module-card h2 {
  margin: 0;
  color: var(--ink);
  font-size: 1.1rem;
  line-height: 1.35;
}

.module-card p {
  margin: 0;
  color: var(--muted);
  line-height: 1.55;
}

.module-card__progress {
  display: grid;
  gap: 6px;
  color: var(--ink);
  font-weight: 700;
}

.module-card__link {
  justify-self: start;
  text-decoration: none;
}
</style>
