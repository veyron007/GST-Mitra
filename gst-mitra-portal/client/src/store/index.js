import axios from 'axios';
import { ElNotification } from 'element-plus';
import { createPinia, defineStore } from 'pinia';
import i18n from '../i18n/index.js';

export const pinia = createPinia();

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  timeout: 12000
});

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export const useSessionStore = defineStore('session', {
  state: () => ({
    user: readJson('gst-mitra-user', null),
    token: localStorage.getItem('gst-mitra-token') || '',
    language: localStorage.getItem('gst-mitra-language') || 'en',
    modules: readJson('gst-mitra-modules', []),
    progress: readJson('gst-mitra-progress', []),
    offline: typeof navigator !== 'undefined' ? !navigator.onLine : false
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
    progressByModule: (state) =>
      state.progress.reduce((map, item) => {
        if (!map[item.moduleId]) map[item.moduleId] = [];
        map[item.moduleId].push(item);
        return map;
      }, {}),
    authHeaders: (state) => (state.token ? { Authorization: `Bearer ${state.token}` } : {})
  },
  actions: {
    notify(message, type = 'success') {
      ElNotification({
        title: 'GST Mitra',
        message,
        type,
        duration: 2600,
        position: 'top-right'
      });
    },
    persistSession() {
      localStorage.setItem('gst-mitra-token', this.token || '');
      localStorage.setItem('gst-mitra-user', JSON.stringify(this.user));
      localStorage.setItem('gst-mitra-language', this.language);
    },
    setLanguage(language) {
      this.language = language;
      i18n.global.locale.value = language;
      localStorage.setItem('gst-mitra-language', language);
    },
    setOffline(value) {
      this.offline = value;
    },
    async register(payload) {
      const { data } = await api.post('/api/auth/register', payload);
      this.user = data.user;
      this.token = data.token;
      this.setLanguage(data.user.preferredLanguage || this.language);
      this.persistSession();
      this.notify(i18n.global.t('notifications.register'));
      return data;
    },
    async login(payload) {
      const { data } = await api.post('/api/auth/login', payload);
      this.user = data.user;
      this.token = data.token;
      this.setLanguage(data.user.preferredLanguage || this.language);
      this.persistSession();
      this.notify(i18n.global.t('notifications.login'));
      return data;
    },
    async hydrate() {
      if (!this.token) return;

      try {
        const { data } = await api.get('/api/auth/me', { headers: this.authHeaders });
        this.user = data.user;
        this.persistSession();
      } catch {
        this.logout(false);
      }
    },
    logout(showNotice = true) {
      this.user = null;
      this.token = '';
      this.progress = [];
      localStorage.removeItem('gst-mitra-token');
      localStorage.removeItem('gst-mitra-user');
      localStorage.removeItem('gst-mitra-progress');
      if (showNotice) this.notify('Signed out', 'info');
    },
    async fetchModules() {
      try {
        const { data } = await api.get('/api/modules', {
          params: { language: this.language }
        });
        this.modules = data.modules;
        localStorage.setItem('gst-mitra-modules', JSON.stringify(this.modules));
        return this.modules;
      } catch (error) {
        if (this.modules.length) {
          this.notify(i18n.global.t('app.offline'), 'warning');
          return this.modules;
        }
        throw error;
      }
    },
    async fetchProgress() {
      if (!this.token) return [];

      try {
        const { data } = await api.get('/api/progress/me', { headers: this.authHeaders });
        this.progress = data.progress;
        localStorage.setItem('gst-mitra-progress', JSON.stringify(this.progress));
        return this.progress;
      } catch {
        return this.progress;
      }
    },
    async updateProgress(payload) {
      if (!this.token) {
        const localRecord = {
          id: `local-${Date.now()}`,
          ...payload,
          updatedAt: new Date().toISOString()
        };
        this.progress = [...this.progress.filter((item) => item.lessonId !== payload.lessonId), localRecord];
        localStorage.setItem('gst-mitra-progress', JSON.stringify(this.progress));
        return localRecord;
      }

      const { data } = await api.put(`/api/progress/${payload.lessonId || 'module'}`, payload, {
        headers: this.authHeaders
      });
      this.progress = [...this.progress.filter((item) => item.id !== data.progress.id), data.progress];
      localStorage.setItem('gst-mitra-progress', JSON.stringify(this.progress));
      this.notify(i18n.global.t('notifications.progress'));
      return data.progress;
    },
    async completeCourse(moduleId, scorePct) {
      if (!this.token) {
        return this.updateProgress({ moduleId, lessonId: null, completed: true, scorePct });
      }

      const { data } = await api.post(
        '/api/progress/course-complete',
        { moduleId, scorePct },
        { headers: this.authHeaders }
      );
      this.progress = [...this.progress.filter((item) => item.id !== data.progress.id), data.progress];
      localStorage.setItem('gst-mitra-progress', JSON.stringify(this.progress));
      this.notify(i18n.global.t('notifications.complete'));
      return data.progress;
    },
    async askChat(message) {
      const { data } = await api.post(
        '/api/chat',
        { message, language: this.language },
        { headers: this.authHeaders }
      );
      return data;
    }
  }
});
