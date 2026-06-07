import { createRouter, createWebHistory } from 'vue-router';
import { useSessionStore } from '../store/index.js';
import HomePage from '../pages/HomePage.vue';
import LoginPage from '../pages/LoginPage.vue';
import ModuleViewer from '../pages/ModuleViewer.vue';
import ProfilePage from '../pages/ProfilePage.vue';
import RegisterPage from '../pages/RegisterPage.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/login', name: 'login', component: LoginPage },
    { path: '/register', name: 'register', component: RegisterPage },
    { path: '/modules/:id', name: 'module', component: ModuleViewer, props: true },
    { path: '/profile', name: 'profile', component: ProfilePage, meta: { requiresAuth: true } }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});

router.beforeEach((to) => {
  const session = useSessionStore();

  if (to.meta.requiresAuth && !session.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }

  return true;
});

export default router;
