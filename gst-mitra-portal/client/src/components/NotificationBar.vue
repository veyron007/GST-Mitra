<script setup>
import { watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useSessionStore } from '../store/index.js';

const { t } = useI18n();
const session = useSessionStore();

watch(
  () => session.offline,
  (offline, wasOffline) => {
    if (offline) session.notify(t('app.offline'), 'warning');
    if (wasOffline && !offline) session.notify(t('app.online'), 'success');
  }
);
</script>

<template>
  <transition name="bar-slide">
    <div v-if="session.offline" class="notification-bar" role="status">
      <el-icon><WarningFilled /></el-icon>
      {{ t('app.offline') }}
    </div>
  </transition>
</template>

<style scoped>
.notification-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 38px;
  background: #fff3cd;
  color: #5f4300;
  font-weight: 800;
}

.bar-slide-enter-active,
.bar-slide-leave-active {
  transition: transform 140ms ease, opacity 140ms ease;
}

.bar-slide-enter-from,
.bar-slide-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>
