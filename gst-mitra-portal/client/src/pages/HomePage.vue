<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import ModuleCard from '../components/ModuleCard.vue';
import ProgressTracker from '../components/ProgressTracker.vue';
import { api, useSessionStore } from '../store/index.js';

const session = useSessionStore();
const { t } = useI18n();
const loading = ref(false);
const search = ref('');
const level = ref('');
const faqs = ref([]);

const filteredModules = computed(() => {
  const query = search.value.trim().toLowerCase();
  return session.modules.filter((module) => {
    const matchesSearch =
      !query ||
      module.title.toLowerCase().includes(query) ||
      module.description.toLowerCase().includes(query) ||
      module.category.toLowerCase().includes(query);
    const matchesLevel = !level.value || module.level === level.value;
    return matchesSearch && matchesLevel;
  });
});

const completedCount = computed(
  () => new Set(session.progress.filter((entry) => entry.completed && !entry.lessonId).map((entry) => entry.moduleId)).size
);

async function load() {
  loading.value = true;
  try {
    await Promise.all([session.fetchModules(), session.fetchProgress(), loadFaq()]);
  } finally {
    loading.value = false;
  }
}

async function loadFaq() {
  const { data } = await api.get('/api/faq', { params: { locale: session.language } });
  faqs.value = data.faqs;
}

watch(
  () => session.language,
  () => loadFaq()
);

onMounted(load);
</script>

<template>
  <section>
    <header class="page-header">
      <div>
        <p class="eyebrow">{{ t('app.name') }}</p>
        <h2 class="page-title">{{ t('home.heading') }}</h2>
        <p class="page-copy">{{ t('home.subheading') }}</p>
      </div>
    </header>

    <div class="stats-grid" aria-label="Learning summary">
      <div class="stat-tile">
        <span>{{ t('home.modules') }}</span>
        <strong>{{ session.modules.length }}</strong>
      </div>
      <div class="stat-tile">
        <span>{{ t('home.progress') }}</span>
        <strong>{{ completedCount }}</strong>
      </div>
      <div class="stat-tile">
        <span>{{ t('home.faq') }}</span>
        <strong>{{ faqs.length }}</strong>
      </div>
    </div>

    <div class="toolbar-row">
      <h2 class="section-title">{{ t('home.modules') }}</h2>
      <div class="toolbar-row">
        <el-input
          v-model="search"
          :placeholder="t('home.search')"
          clearable
          data-cy="module-search"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-select v-model="level" :placeholder="t('home.level')" clearable>
          <el-option :label="t('home.all')" value="" />
          <el-option label="Beginner" value="beginner" />
          <el-option label="Intermediate" value="intermediate" />
          <el-option label="Advanced" value="advanced" />
        </el-select>
      </div>
    </div>

    <el-skeleton v-if="loading && !session.modules.length" :rows="6" animated />
    <div v-else class="module-grid">
      <ModuleCard
        v-for="module in filteredModules"
        :key="module.id"
        :module="module"
        :progress="session.progress"
      />
    </div>

    <div class="viewer-layout" style="margin-top: 28px;">
      <section class="support-panel">
        <h2 class="section-title">{{ t('home.progress') }}</h2>
        <ProgressTracker :modules="session.modules" :progress="session.progress" />
      </section>

      <section class="support-panel">
        <h2 class="section-title">{{ t('home.faq') }}</h2>
        <el-collapse>
          <el-collapse-item v-for="faq in faqs" :key="faq.id" :title="faq.question" :name="faq.id">
            <p>{{ faq.answer }}</p>
          </el-collapse-item>
        </el-collapse>
      </section>
    </div>
  </section>
</template>
