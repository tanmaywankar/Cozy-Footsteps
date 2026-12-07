<script setup>
import { useRoute, useRouter } from 'vue-router';
import { Compass, Home, Users, User } from '@lucide/vue';

const route = useRoute();
const router = useRouter();

const navItems = [
  { name: 'map', path: '/map', label: 'Map', icon: Compass },
  { name: 'home', path: '/', label: 'Home', icon: Home },
  { name: 'friends', path: '/friends', label: 'Friends', icon: Users },
];
</script>

<template>
  <!-- Top-Left Circular Account / Profile Button -->
  <button
    type="button"
    aria-label="Account Profile"
    @click="router.push('/profile')"
    class="fixed top-5 left-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-white shadow-md shadow-black/10 ring-1 ring-black/5 transition-transform duration-150 active:scale-95"
  >
    <User
      class="h-7 w-7 text-black transition-opacity duration-150"
      :class="route.name === 'profile' ? 'opacity-100' : 'opacity-70'"
    />
  </button>

  <!-- Responsive Navigation: Bottom Pill on Mobile, Left Expanding Side Rail on Desktop -->
  <nav
    aria-label="Primary Navigation"
    class="group fixed bottom-5 left-1/2 z-50 -translate-x-1/2 font-['Poppins',sans-serif] md:bottom-auto md:left-5 md:top-1/2 md:translate-x-0 md:-translate-y-1/2"
  >
    <div
      class="flex flex-row md:flex-col items-center md:items-stretch gap-2 rounded-full md:rounded-[32px] bg-white p-2 shadow-lg shadow-black/10 ring-1 ring-black/5 transition-all duration-200"
    >
      <button
        v-for="item in navItems"
        :key="item.name"
        type="button"
        @click="router.push(item.path)"
        class="flex items-center justify-center md:justify-start rounded-full p-3 text-[15px] font-medium text-black transition-all duration-150"
        :class="
          route.name === item.name
            ? 'bg-black/10 opacity-100'
            : 'opacity-70 hover:bg-black/5'
        "
      >
        <component :is="item.icon" class="h-7 w-7 shrink-0" />

        <span
          class="hidden md:inline-block max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-200 group-hover:ml-3.5 group-hover:max-w-[120px] group-hover:pr-2.5 group-hover:opacity-100"
        >
          {{ item.label }}
        </span>
      </button>
    </div>
  </nav>
</template>