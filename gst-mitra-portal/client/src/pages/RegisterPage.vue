<script setup>
import { reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { supportedLanguages } from '../i18n/index.js';
import { useSessionStore } from '../store/index.js';

const { t } = useI18n();
const router = useRouter();
const session = useSessionStore();
const loading = ref(false);
const form = reactive({
  name: '',
  email: '',
  phone: '',
  password: '',
  preferredLanguage: session.language
});

async function submit() {
  loading.value = true;
  try {
    await session.register(form);
    router.push('/');
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section class="form-page">
    <div class="form-panel">
      <p class="eyebrow">{{ t('app.name') }}</p>
      <h2 class="page-title">{{ t('auth.registerTitle') }}</h2>

      <el-form class="auth-form" label-position="top" @submit.prevent="submit">
        <el-form-item :label="t('auth.name')" required>
          <el-input v-model="form.name" autocomplete="name" data-cy="register-name" />
        </el-form-item>
        <el-form-item :label="t('auth.email')" required>
          <el-input v-model="form.email" type="email" autocomplete="email" data-cy="register-email" />
        </el-form-item>
        <el-form-item :label="t('auth.phone')">
          <el-input v-model="form.phone" type="tel" autocomplete="tel" />
        </el-form-item>
        <el-form-item :label="t('auth.password')" required>
          <el-input v-model="form.password" type="password" autocomplete="new-password" show-password data-cy="register-password" />
        </el-form-item>
        <el-form-item :label="t('app.language')">
          <el-select v-model="form.preferredLanguage">
            <el-option
              v-for="language in supportedLanguages"
              :key="language.code"
              :label="language.label"
              :value="language.code"
            />
          </el-select>
        </el-form-item>
        <el-button type="primary" native-type="submit" :loading="loading" data-cy="register-submit">
          <el-icon><CirclePlus /></el-icon>
          {{ t('auth.submitRegister') }}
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
