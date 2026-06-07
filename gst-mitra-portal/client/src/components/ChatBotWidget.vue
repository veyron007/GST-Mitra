<script setup>
import { nextTick, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useSessionStore } from '../store/index.js';

const { t } = useI18n();
const session = useSessionStore();
const open = ref(false);
const input = ref('');
const loading = ref(false);
const messages = ref([
  {
    role: 'bot',
    text: 'Namaste. I can help with GST registration, invoices, returns, and module guidance.'
  }
]);
const thread = ref(null);

async function scrollToBottom() {
  await nextTick();
  if (thread.value) thread.value.scrollTop = thread.value.scrollHeight;
}

async function send() {
  const message = input.value.trim();
  if (!message) return;

  messages.value.push({ role: 'user', text: message });
  input.value = '';
  loading.value = true;
  await scrollToBottom();

  try {
    const response = await session.askChat(message);
    messages.value.push({ role: 'bot', text: response.reply, actions: response.suggestedActions });
  } catch {
    messages.value.push({
      role: 'bot',
      text: 'Support is temporarily unavailable. Cached learning modules are still available offline.'
    });
  } finally {
    loading.value = false;
    await scrollToBottom();
  }
}
</script>

<template>
  <div class="chat-widget">
    <transition name="chat-pop">
      <section v-if="open" class="chat-widget__panel" :aria-label="t('chat.title')">
        <header>
          <strong>{{ t('chat.title') }}</strong>
          <el-button text :aria-label="t('chat.close')" @click="open = false">
            <el-icon><Close /></el-icon>
          </el-button>
        </header>

        <div ref="thread" class="chat-widget__thread" role="log" aria-live="polite">
          <article
            v-for="(message, index) in messages"
            :key="index"
            class="chat-widget__message"
            :class="`chat-widget__message--${message.role}`"
          >
            <p>{{ message.text }}</p>
            <div v-if="message.actions" class="chat-widget__actions">
              <el-tag v-for="action in message.actions" :key="action" type="info">
                {{ action }}
              </el-tag>
            </div>
          </article>
        </div>

        <form class="chat-widget__form" @submit.prevent="send">
          <el-input
            v-model="input"
            type="textarea"
            :autosize="{ minRows: 1, maxRows: 3 }"
            :placeholder="t('chat.placeholder')"
            data-cy="chat-input"
          />
          <el-button type="primary" native-type="submit" :loading="loading" :aria-label="t('chat.send')">
            <el-icon><Promotion /></el-icon>
          </el-button>
        </form>
      </section>
    </transition>

    <el-button
      class="chat-widget__launcher"
      type="primary"
      circle
      :aria-label="t('chat.open')"
      data-cy="chat-open"
      @click="open = !open"
    >
      <el-icon><ChatDotRound /></el-icon>
    </el-button>
  </div>
</template>

<style scoped>
.chat-widget {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 100;
}

.chat-widget__launcher {
  width: 56px;
  height: 56px;
  box-shadow: var(--shadow);
}

.chat-widget__panel {
  position: absolute;
  right: 0;
  bottom: 70px;
  display: grid;
  grid-template-rows: auto minmax(220px, 340px) auto;
  width: min(390px, calc(100vw - 28px));
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  box-shadow: var(--shadow);
}

.chat-widget__panel header,
.chat-widget__form {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px;
}

.chat-widget__panel header {
  border-bottom: 1px solid var(--line);
  background: var(--brand-blue);
  color: #fff;
}

.chat-widget__thread {
  display: grid;
  align-content: start;
  gap: 10px;
  overflow: auto;
  padding: 12px;
  background: var(--surface-soft);
}

.chat-widget__message {
  max-width: 86%;
  border-radius: 8px;
  padding: 10px 12px;
  line-height: 1.45;
}

.chat-widget__message p {
  margin: 0;
}

.chat-widget__message--bot {
  justify-self: start;
  background: #fff;
  color: var(--ink);
}

.chat-widget__message--user {
  justify-self: end;
  background: var(--brand-blue);
  color: #fff;
}

.chat-widget__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.chat-widget__form {
  border-top: 1px solid var(--line);
}

.chat-pop-enter-active,
.chat-pop-leave-active {
  transition: transform 140ms ease, opacity 140ms ease;
}

.chat-pop-enter-from,
.chat-pop-leave-to {
  transform: translateY(8px);
  opacity: 0;
}
</style>
