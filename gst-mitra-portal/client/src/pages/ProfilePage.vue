<script setup>
import { onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import ProgressTracker from '../components/ProgressTracker.vue';
import { useSessionStore } from '../store/index.js';

const { t } = useI18n();
const session = useSessionStore();

onMounted(() => {
  session.fetchModules();
  session.fetchProgress();
});
</script>

<template>
  <section>
    <header class="page-header">
      <div>
        <p class="eyebrow">{{ t('profile.saved') }}</p>
        <h2 class="page-title">{{ t('profile.title') }}</h2>
      </div>
    </header>

    <div class="profile-grid">
      <section class="profile-panel">
        <el-avatar :size="72" icon="UserFilled" />
        <h2>{{ session.user?.name }}</h2>
        <p>{{ session.user?.email }}</p>
        <el-tag>{{ session.user?.preferredLanguage || session.language }}</el-tag>
      </section>

      <section class="profile-panel">
        <h2 class="section-title">{{ t('profile.learning') }}</h2>
        <ProgressTracker :modules="session.modules" :progress="session.progress" />
      </section>
    </div>
  </section>
</template>

<style scoped>
.profile-panel h2 {
  margin-bottom: 6px;
}

.profile-panel p {
  color: var(--muted);
}
</style>
