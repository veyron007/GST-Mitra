<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import { useSessionStore } from '../store/index.js';

defineProps({
  collapsed: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['toggle']);
const route = useRoute();
const session = useSessionStore();
const { t } = useI18n();

const menuItems = computed(() => [
  { path: '/', label: t('nav.home'), icon: 'HomeFilled', show: true },
  { path: '/profile', label: t('nav.profile'), icon: 'User', show: session.isAuthenticated },
  { path: '/login', label: t('nav.login'), icon: 'Key', show: !session.isAuthenticated },
  { path: '/register', label: t('nav.register'), icon: 'EditPen', show: !session.isAuthenticated }
]);
</script>

<template>
  <aside class="side-menu" :class="{ 'side-menu--collapsed': collapsed }" aria-label="Primary navigation">
    <div class="side-menu__brand">
      <div class="brand-mark" aria-hidden="true">GST</div>
      <div v-if="!collapsed" class="brand-copy">
        <strong>{{ t('app.name') }}</strong>
        <span>{{ t('app.portal') }}</span>
      </div>
    </div>

    <el-button
      class="side-menu__toggle"
      :aria-label="t('app.menu')"
      @click="emit('toggle')"
    >
      <el-icon>
        <Fold v-if="!collapsed" />
        <Expand v-else />
      </el-icon>
    </el-button>

    <el-menu
      :default-active="route.path"
      :collapse="collapsed"
      :router="true"
      class="side-menu__nav"
    >
      <el-menu-item
        v-for="item in menuItems.filter((entry) => entry.show)"
        :key="item.path"
        :index="item.path"
        :aria-label="item.label"
        :title="item.label"
      >
        <el-icon>
          <component :is="item.icon" />
        </el-icon>
        <template #title>{{ item.label }}</template>
      </el-menu-item>
    </el-menu>
  </aside>
</template>

<style scoped>
.side-menu {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden auto;
  border-right: 1px solid var(--line);
  background: var(--brand-blue-dark);
  color: #fff;
  transition: width 160ms ease;
}

.side-menu__brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 86px;
  padding: 18px;
}

.brand-mark {
  display: grid;
  place-items: center;
  flex: 0 0 44px;
  width: 44px;
  height: 44px;
  border: 2px solid rgba(255, 255, 255, 0.7);
  border-radius: 8px;
  background: linear-gradient(135deg, var(--brand-saffron), var(--brand-green));
  color: #fff;
  font-size: 0.78rem;
  font-weight: 900;
}

.brand-copy {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.brand-copy strong,
.brand-copy span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.brand-copy span {
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.86rem;
}

.side-menu__toggle {
  display: flex;
  width: calc(100% - 28px);
  margin: 0 14px 16px;
  border-color: rgba(255, 255, 255, 0.24);
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.side-menu__nav {
  border: 0;
  background: transparent;
}

.side-menu__nav :deep(.el-menu-item) {
  min-height: 50px;
  color: rgba(255, 255, 255, 0.86);
}

.side-menu__nav :deep(.el-menu-item.is-active),
.side-menu__nav :deep(.el-menu-item:hover) {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

.side-menu--collapsed .side-menu__brand {
  justify-content: center;
  padding-inline: 12px;
}
</style>
