import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import MapView from '../views/MapView.vue';
import FriendsView from '../views/FriendsView.vue';
import ProfileView from '../views/ProfileView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/map', name: 'map', component: MapView },
  { path: '/friends', name: 'friends', component: FriendsView },
  { path: '/profile', name: 'profile', component: ProfileView },
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
});