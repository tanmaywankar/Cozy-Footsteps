import { createRouter, createWebHistory } from "vue-router";
import { gameStore } from "../stores/gameStore";
import HomeView from "../views/HomeView.vue";
import MapView from "../views/MapView.vue";
import FriendsView from "../views/FriendsView.vue";
import ProfileView from "../views/ProfileView.vue";
import LoginView from "../views/LoginView.vue";
import SignupView from "../views/SignupView.vue";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/map", name: "map", component: MapView },
  { path: "/friends", name: "friends", component: FriendsView },
  { path: "/profile", name: "profile", component: ProfileView },
  {
    path: "/login",
    name: "login",
    component: LoginView,
    meta: { hideChrome: true, guestOnly: true },
  },
  {
    path: "/signup",
    name: "signup",
    component: SignupView,
    meta: { hideChrome: true, guestOnly: true },
  },
  {
    path: "/visit/:handle",
    name: "friend-visit",
    component: () => import("../views/FriendVisitView.vue"),
    meta: { hideChrome: true, requiresAuth: true },
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

let initialized = false;

router.beforeEach(async (to) => {
  if (!initialized) {
    await gameStore.init();
    initialized = true;
  }

  if (to.meta.guestOnly && gameStore.session) {
    return { name: "home" };
  }

  if (to.meta.requiresAuth && !gameStore.session) {
    return { name: "friends" };
  }
});