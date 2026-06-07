<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { supportedLanguages } from './i18n/index.js';
import { useSessionStore } from './store/index.js';
import ChatBotWidget from './components/ChatBotWidget.vue';
import NotificationBar from './components/NotificationBar.vue';
import SideMenu from './components/SideMenu.vue';

const route = useRoute();
const router = useRouter();
const session = useSessionStore();
const { t } = useI18n();
const collapsed = ref(false);
const isNarrow = ref(false);

const shellClass = computed(() => ({
  'app-shell': true,
  'app-shell--collapsed': collapsed.value || isNarrow.value
}));

function updateOnlineState() {
  session.setOffline(!navigator.onLine);
}

function updateViewportState() {
  isNarrow.value = window.innerWidth < 980;
}

function changeLanguage(language) {
  session.setLanguage(language);
  session.fetchModules();
}

function logout() {
  session.logout();
  router.push('/');
}

onMounted(() => {
  updateViewportState();
  session.hydrate();
  session.fetchModules();
  session.fetchProgress();
  window.addEventListener('online', updateOnlineState);
  window.addEventListener('offline', updateOnlineState);
  window.addEventListener('resize', updateViewportState);
});

onUnmounted(() => {
  window.removeEventListener('online', updateOnlineState);
  window.removeEventListener('offline', updateOnlineState);
  window.removeEventListener('resize', updateViewportState);
});

watch(
  () => route.fullPath,
  () => {
    if (window.innerWidth < 820) collapsed.value = true;
  }
);
</script>

<template>
  <a class="skip-link" href="#main-content">{{ t('app.skip') }}</a>
  <div :class="shellClass">
    <SideMenu :collapsed="collapsed || isNarrow" @toggle="collapsed = !collapsed" />

    <div class="app-main">
      <NotificationBar />

      <header class="topbar" role="banner">
        <div>
          <p class="eyebrow">{{ t('app.portal') }}</p>
          <h1>{{ t('app.name') }}</h1>
        </div>

        <div class="topbar__actions">
          <el-select
            :model-value="session.language"
            :aria-label="t('app.language')"
            class="language-select"
            @change="changeLanguage"
          >
            <el-option
              v-for="language in supportedLanguages"
              :key="language.code"
              :label="language.label"
              :value="language.code"
            />
          </el-select>

          <el-button v-if="session.isAuthenticated" type="primary" plain @click="logout">
            <el-icon><SwitchButton /></el-icon>
            {{ t('auth.logout') }}
          </el-button>
        </div>
      </header>

      <main id="main-content" class="content" tabindex="-1">
        <router-view />
      </main>
    </div>

    <ChatBotWidget />
  </div>
</template>
