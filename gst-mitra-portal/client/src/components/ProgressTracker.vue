<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps({
  modules: {
    type: Array,
    default: () => []
  },
  progress: {
    type: Array,
    default: () => []
  }
});

const { t } = useI18n();

const rows = computed(() =>
  props.modules.map((module) => {
    const moduleProgress = props.progress.filter((entry) => entry.moduleId === module.id);
    const completed = moduleProgress.some((entry) => entry.completed && !entry.lessonId);
    const completedLessons = moduleProgress.filter((entry) => entry.completed && entry.lessonId).length;
    const totalLessons = module.lessons?.length || 1;
    const percentage = completed ? 100 : Math.min(100, Math.round((completedLessons / totalLessons) * 100));

    return {
      id: module.id,
      title: module.title,
      percentage,
      scorePct: moduleProgress.find((entry) => entry.scorePct != null)?.scorePct
    };
  })
);
</script>

<template>
  <section class="progress-tracker" :aria-label="t('home.progress')">
    <div class="progress-tracker__row" v-for="row in rows" :key="row.id">
      <div>
        <strong>{{ row.title }}</strong>
        <span v-if="row.scorePct != null">{{ t('module.score') }}: {{ row.scorePct }}%</span>
      </div>
      <el-progress :percentage="row.percentage" />
    </div>
  </section>
</template>

<style scoped>
.progress-tracker {
  display: grid;
  gap: 14px;
}

.progress-tracker__row {
  display: grid;
  gap: 8px;
}

.progress-tracker__row > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.progress-tracker span {
  color: var(--muted);
  font-size: 0.9rem;
}
</style>
