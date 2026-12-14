import { createRouter, createWebHistory } from '@ionic/vue-router';
import { doc, getDoc } from 'firebase/firestore';
import type { RouteRecordRaw } from 'vue-router';

import { utilisateurCourant } from '@/auth';
import { db } from '@/firebase';
import AdminPage from '@/views/AdminPage.vue';
import AjouterVehiculePage from '@/views/AjouterVehiculePage.vue';
import AjouterVoiturePage from '@/views/AjouterVoiturePage.vue';
import AnnoncesPage from '@/views/AnnoncesPage.vue';
import DemandesOuvertesPage from '@/views/DemandesOuvertesPage.vue';
import InscriptionPage from '@/views/InscriptionPage.vue';
import HomePage from '@/views/HomePage.vue';
import LoginPage from '@/views/LoginPage.vue';
import MesDevisPage from '@/views/MesDevisPage.vue';
import MesAnnoncesPage from '@/views/MesAnnoncesPage.vue';
import MesDemandesPage from '@/views/MesDemandesPage.vue';
import MesLocationsPage from '@/views/MesLocationsPage.vue';
import ProfilPage from '@/views/ProfilPage.vue';
import MesVehiculesPage from '@/views/MesVehiculesPage.vue';
import StatutEntreprisePage from '@/views/StatutEntreprisePage.vue';
import VoitureDetailPage from '@/views/VoitureDetailPage.vue';
import VoituresPage from '@/views/VoituresPage.vue';

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/login' },
  { path: '/bienvenue', name: 'Bienvenue', component: HomePage },
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/inscription', name: 'Inscription', component: InscriptionPage },
  { path: '/home', redirect: '/mes-demandes' },
  {
    path: '/mes-demandes',
    name: 'MesDemandes',
    component: MesDemandesPage,
    meta: { requiresAuth: true, role: 'client' },
  },
  {
    path: '/demandes',
    name: 'DemandesOuvertes',
    component: DemandesOuvertesPage,
    meta: { requiresAuth: true, role: 'company', approved: true },
  },
  { path: '/admin', name: 'Admin', component: AdminPage, meta: { requiresAuth: true, role: 'admin', section: 'validations' } },
  { path: '/admin/moderation', name: 'Moderation', component: AdminPage, meta: { requiresAuth: true, role: 'admin', section: 'moderation' } },
  { path: '/annonces', name: 'Annonces', component: AnnoncesPage },
  {
    path: '/statut-entreprise',
    name: 'StatutEntreprise',
    component: StatutEntreprisePage,
    meta: { requiresAuth: true, role: 'company' },
  },
  {
    path: '/voitures',
    name: 'MesVehicules',
    component: MesVehiculesPage,
    meta: { requiresAuth: true, role: 'company', approved: true },
  },
  {
    path: '/mes-annonces',
    name: 'MesAnnonces',
    component: MesAnnoncesPage,
    meta: { requiresAuth: true, role: 'company', approved: true },
  },
  {
    path: '/mes-devis',
    name: 'MesDevis',
    component: MesDevisPage,
    meta: { requiresAuth: true, role: 'company', approved: true },
  },
  { path: '/profil', name: 'Profil', component: ProfilPage, meta: { requiresAuth: true } },
  {
    path: '/vehicule/nouveau',
    name: 'AjouterVehicule',
    component: AjouterVehiculePage,
    meta: { requiresAuth: true, role: 'company', approved: true },
  },
  // Ancien parcours conservé pour compatibilité de démonstration.
  { path: '/home-legacy', component: VoituresPage, meta: { requiresAuth: true } },
  { path: '/voiture/nouvelle', name: 'AjouterVoiture', component: AjouterVoiturePage, meta: { requiresAuth: true } },
  { path: '/voiture/:id', name: 'VoitureDetail', component: VoitureDetailPage, meta: { requiresAuth: true } },
  { path: '/mes-locations', name: 'MesLocations', component: MesLocationsPage, meta: { requiresAuth: true } },
];
const router = createRouter({ history: createWebHistory(import.meta.env.BASE_URL), routes });
router.beforeEach(async (to) => {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  const user = await utilisateurCourant();
  if (to.meta.requiresAuth && !user) return '/login';
  if (to.path === '/home' && user) {
    const profile = await getDoc(doc(db, 'users', user.uid));
    if (profile.data()?.role === 'company') return '/statut-entreprise';
    if ((await getDoc(doc(db, 'admins', user.uid))).exists()) return '/admin';
    return '/mes-demandes';
  }
  if ((to.path === '/login' || to.path === '/inscription') && user) {
    const profile = await getDoc(doc(db, 'users', user.uid));
    return (await getDoc(doc(db, 'admins', user.uid))).exists()
      ? '/admin'
      : profile.data()?.role === 'company'
        ? '/statut-entreprise'
        : '/mes-demandes';
  }
  if (to.meta.requiresAuth && user) {
    const profile = await getDoc(doc(db, 'users', user.uid));
    const role = profile.data()?.role;
    if (!role && !(await getDoc(doc(db, 'admins', user.uid))).exists()) return '/login';
    if (!role && to.meta.role !== 'admin') return '/admin';
    if (to.meta.role === 'admin' && !(await getDoc(doc(db, 'admins', user.uid))).exists())
      return role === 'company' ? '/statut-entreprise' : '/mes-demandes';
    if (to.meta.role && role !== to.meta.role) return role === 'company' ? '/statut-entreprise' : '/mes-demandes';
    if (to.meta.approved && role === 'company') {
      const company = await getDoc(doc(db, 'companies', user.uid));
      if (company.data()?.status !== 'approved') return '/statut-entreprise';
    }
  }
});
export default router;
