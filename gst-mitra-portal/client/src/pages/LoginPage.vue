<script setup>
import { reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { useSessionStore } from '../store/index.js';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const session = useSessionStore();
const loading = ref(false);
const form = reactive({
  email: '',
  password: ''
});

async function submit() {
  loading.value = true;
  try {
    await session.login(form);
    router.push(route.query.redirect || '/');
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section class="form-page">
    <div class="form-panel">
      <p class="eyebrow">{{ t('auth.welcome') }}</p>
      <h2 class="page-title">{{ t('auth.loginTitle') }}</h2>

      <el-form class="auth-form" label-position="top" @submit.prevent="submit">
        <el-form-item :label="t('auth.email')" required>
          <el-input v-model="form.email" type="email" autocomplete="email" data-cy="login-email" />
        </el-form-item>
        <el-form-item :label="t('auth.password')" required>
          <el-input v-model="form.password" type="password" autocomplete="current-password" show-password data-cy="login-password" />
        </el-form-item>
        <el-button type="primary" native-type="submit" :loading="loading" data-cy="login-submit">
          <el-icon><Key /></el-icon>
          {{ t('auth.submitLogin') }}
        </el-button>
      </el-form>
    </div>
  </section>
</template>

<style scoped>
.auth-form {
  display: grid;
  gap: 6px;
  margin-top: 22px;
}
</style>
