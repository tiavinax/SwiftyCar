import { createRouter, createWebHistory } from '@ionic/vue-router';
// ---- Tiavina
import { utilisateurCourant } from '@/auth';
import type { RouteRecordRaw } from 'vue-router';
import VoituresPage from '@/views/VoituresPage.vue'
import VoitureDetailPage from '@/views/VoitureDetailPage.vue'
import InscriptionPage from '@/views/InscriptionPage.vue'
// -------------
// ---- Celina
import MesLocationsPage from '@/views/MesLocationsPage.vue'
import ReservationPage from '@/views/ReservationPage.vue'
// -------------

import HomePage from '@/views/HomePage.vue';
import LoginPage from '@/views/LoginPage.vue'

const routes: RouteRecordRaw[] = [
  // --- Tiavina ------
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/inscription', name: 'Inscription', component: InscriptionPage },
  { path: '/home', name: 'Home', component: VoituresPage, meta: { requiresAuth: true } },
  { path: '/voiture/:id', name: 'VoitureDetail', component: VoitureDetailPage, meta: { requiresAuth: true } },
  // ------------------

  // --- Celina ---
  { path: '/mes-locations', name: 'MesLocations', component: MesLocationsPage, meta: { requiresAuth: true } },
  { path: '/reservation/:id', name: 'Reservation', component: ReservationPage, meta: { requiresAuth: true } },
  // --------------
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to) => {
  const user = await utilisateurCourant()

  if (to.meta.requiresAuth && !user) return '/login'
  if ((to.path === '/login' || to.path === '/inscription') && user) return '/home'
})

export default router;
