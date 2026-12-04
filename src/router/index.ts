import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { utilisateurCourant } from '@/auth';


import HomePage from '@/views/HomePage.vue';
import LoginPage from '@/views/LoginPage.vue'

const routes: RouteRecordRaw[] = [
  // --- Tiavina ------
  { path: '/', redirect: '/login' },
  { path: '/home', name: 'Home', component: HomePage, meta: { requiresAuth: true } },
  { path: '/login', name: 'Login', component: LoginPage },
  // ------------------

];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to) => {
  const user = await utilisateurCourant()

  if (to.meta.requiresAuth && !user) return '/login'
  if (to.path === '/login' && user) return '/home'
})

export default router;
